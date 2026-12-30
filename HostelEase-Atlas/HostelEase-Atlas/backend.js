import { team, initialWorker } from "./team.js";
import hashes from "./demo-hashes.js";
import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { randomBytes } from "node:crypto";
import sample from "./sample.js";

const app = express();
let key, ready;
const User = mongoose.model("User", {
  role: { type: String, unique: true },
  hash: String,
});
const Ticket = mongoose.model("Complaint", {
  id: { type: Number, unique: true },
  title: String,
  note: String,
  cat: Number,
  state: Number,
  time: Number,
  room: String,
  rating: Number,
  assignee: String,
});
const Counter = mongoose.model("Counter", { _id: String, value: Number });
const Config = mongoose.model("Config", { _id: String, secret: String });
async function setup() {
  if (!process.env.MONGODB_URI) throw Error("Missing MONGODB_URI");
  if (mongoose.connection.readyState !== 1)
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "hostelEaseReview2",
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 8000,
    });
  await Promise.all([User.init(), Ticket.init()]);
  // All function instances share the same key across cold starts.
  const config = await Config.findOneAndUpdate(
    { _id: "session" },
    { $setOnInsert: { secret: randomBytes(32).toString("hex") } },
    { upsert: true, returnDocument: "after" },
  );
  key = new TextEncoder().encode(process.env.JWT_SECRET || config.secret);
  if (!(await Counter.exists({ _id: "ticket" }))) {
    for (const role of ["student", "admin", ...team]) {
      await User.updateOne(
        { role },
        { $setOnInsert: { role, hash: hashes[role] } },
        { upsert: true },
      );
    }
    for (const t of sample) {
      const record = t.state ? { ...t, assignee: initialWorker(t.id) } : t;
      await Ticket.updateOne(
        { id: t.id },
        { $setOnInsert: record },
        { upsert: true },
      );
    }
    await Counter.updateOne(
      { _id: "ticket" },
      { $setOnInsert: { value: 128 } },
      { upsert: true },
    );
  }
}
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.set("Content-Security-Policy", "frame-ancestors 'none'");
  res.set("Referrer-Policy", "no-referrer");
  next();
});
if (!process.env.VERCEL) app.use(express.static("dist"));
app.use(
  "/api",
  express.json({ limit: "8kb" }),
  cookieParser(),
  (req, res, next) => {
    res.set("Cache-Control", "no-store");
    if (req.method !== "GET" && !req.is("application/json"))
      return res.sendStatus(415);
    next();
  },
);
app.use("/api", async (req, res, next) => {
  try {
    ready ??= setup().catch((e) => {
      ready = undefined;
      throw e;
    });
    await ready;
    next();
  } catch (error) {
    console.error("MongoDB initialization failed", error.name, error.code);
    res
      .status(503)
      .json({
        ok: false,
        error: process.env.MONGODB_URI
          ? "MongoDB unavailable"
          : "Missing MONGODB_URI",
      });
  }
});
app.get("/api/health", async (req, res) => {
  await mongoose.connection.db.admin().ping();
  res.json({ ok: true, database: "MongoDB" });
});
app.post("/api/login", async (req, res) => {
  const { role, password } = req.body || {};
  if (
    typeof role !== "string" ||
    !Object.hasOwn(hashes, role) ||
    typeof password !== "string" ||
    password.length > 72
  )
    return res.sendStatus(401);
  const user = typeof role === "string" && (await User.findOne({ role }));
  if (
    !user ||
    typeof password !== "string" ||
    !(await bcrypt.compare(password, user.hash))
  )
    return res.sendStatus(401);
  const token = await new SignJWT({ role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(key);
  res
    .cookie("he", token, {
      httpOnly: true,
      secure: !!process.env.VERCEL || req.get("x-forwarded-proto") === "https",
      sameSite: "strict",
      maxAge: 3600000,
    })
    .json({ role });
});
app.post("/api/logout", (req, res) => res.clearCookie("he").json({}));
app.use("/api", async (req, res, next) => {
  try {
    req.role = (
      await jwtVerify(req.cookies.he, key, { algorithms: ["HS256"] })
    ).payload.role;
  } catch {
    return res.sendStatus(401);
  }
  next();
});
app.get("/api/complaints", async (req, res) => {
  const scope =
    req.role === "student"
      ? { room: "B-204" }
      : team.includes(req.role)
        ? { assignee: req.role, state: { $gt: 0 } }
        : {};
  res.json({
    role: req.role,
    items: await Ticket.find(scope).sort({ id: -1 }),
  });
});
app.post("/api/complaints", async (req, res) => {
  if (req.role !== "student") return res.sendStatus(403);
  const { title, note, cat } = req.body;
  if (
    ![title, note].every((x) => typeof x === "string" && x.trim()) ||
    title.length > 75 ||
    note.length > 500 ||
    !Number.isInteger(cat) ||
    cat < 0 ||
    cat > 5
  )
    return res.sendStatus(400);
  const counter = await Counter.findByIdAndUpdate(
    "ticket",
    { $inc: { value: 1 } },
    { returnDocument: "after" },
  );
  res.status(201).json(
    await Ticket.create({
      id: counter.value,
      title: title.trim(),
      note: note.trim(),
      cat,
      state: 0,
      room: "B-204",
      time: Date.now(),
    }),
  );
});
app.patch("/api/complaints/:id", async (req, res) => {
  const { state, rating } = req.body;
  let filter = { id: Number(req.params.id) },
    update;
  // Match the previous state so a double click cannot skip a step.
  if (req.role === "admin" && state === 1) {
    if (!team.includes(req.body.assignee)) return res.sendStatus(400);
    filter.state = 0;
    update = { state, assignee: req.body.assignee };
  } else if (team.includes(req.role) && [2, 3].includes(state)) {
    filter.assignee = req.role;
    filter.state = state - 1;
    update = { state };
  } else if (
    req.role === "student" &&
    Number.isInteger(rating) &&
    rating >= 1 &&
    rating <= 5
  ) {
    Object.assign(filter, {
      state: 3,
      room: "B-204",
      rating: { $exists: false },
    });
    update = { rating };
  } else return res.sendStatus(403);
  const ticket = await Ticket.findOneAndUpdate(filter, update, {
    returnDocument: "after",
  });
  if (!ticket) return res.sendStatus(409);
  res.json(ticket);
});
app.use((err, req, res, next) => {
  console.error(err.name, err.code);
  res.sendStatus(err.status || 500);
});
export default app;
