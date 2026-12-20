class Student {
    constructor(name, rollno) {
        this.name = name.trim();
        this.rollno = String(rollno).trim();
    }

    static validName(name) {
        return typeof name === 'string' && name.trim().length > 0;
    }

    static validRoll(rollno) {
        return (typeof rollno === 'string' || Number.isSafeInteger(rollno))
            && /^[0-9]+$/.test(String(rollno).trim());
    }
}

module.exports = Student;
