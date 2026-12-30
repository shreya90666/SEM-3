# HostelEase | Review 2

React + Vite, Node.js + Express on Vercel Functions, JWT sessions, Mongoose and MongoDB Atlas. This demo uses a shared student room and sample accounts. Use fictional complaints only.

## Deploy from Windows

1. In https://vercel.com/marketplace/mongodbatlas/atlas select Install, team shreya-9426, Free cluster and Free plan. Connect the database to hostelease, including Production, with MONGODB_URI. If already connected, reuse it. Never share the value or put it in frontend code.
2. Sign into Vercel CLI on your laptop if necessary with npx.cmd vercel@latest login. Use the same account that owns hostelease.
3. Run Deploy-HostelEase.bat inside this folder or use node deploy.mjs in the VS Code terminal. Requires Node 24, npm and internet. Vercel installs app dependencies. The script stages the release, checks the MongoDB API and promotes only after a successful check. If Vercel requests a protection bypass for its own curl command, follow the CLI instructions in your account.
4. Open https://hostelease-ten.vercel.app/api/health and check for {"ok":true,"database":"MongoDB"}. Then open https://hostelease-ten.vercel.app in a private window. If your Vercel domain has changed use the assigned domain in the dashboard.

## Demo

Use the separate Review-Logins.txt one folder above this project. Keep it private and outside the deployed directory. The eight sample complaints are inserted once. Previous Vercel demo records remain separate. In Atlas Data Explorer look in hostelEaseReview2, collection complaints. The other collections hold hashed demo passwords, a ticket counter and a JWT signing key. Optional JWT_SECRET overrides the generated key. Use an independent secret manager and individual accounts for real use.

Submit a sample complaint as Student. Sign in as Warden and assign it to Neha. Sign in as Neha, start the job and mark it resolved. As Student, rate it. Refresh to verify persistence. If you need to undo a release, use the previous successful deployment in the Vercel dashboard and promote it.

## Local development

With Node 24, run npm ci, npm run build and npm start. Set MONGODB_URI in an untracked .env file first. To test with MongoDB Community on your laptop use MONGODB_URI=mongodb://127.0.0.1:27017 and visit http://127.0.0.1:5050. Local and Atlas databases are separate.
