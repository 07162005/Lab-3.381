//3a
let classRoster = ["alice", "tom", "charlie", "diana", "evan"];
console.log(classRoster.toString());
console.log(classRoster);
classRoster.push("fiona", "nancy");
classRoster.shift()
console.log(classRoster)
console.log(classRoster.length)
//3b
let classInfo = {
    className: "ENSF381: Full-Stack Web Development",
    instructor: "Dr. Smith",
    students: classRoster,
    details: {
        semester: "Winter",
        year: 2026
    },
    schedule: ["Monday", "Wednesday", "Friday"]
}
classInfo.instructor = "Dr. Abdellatif"
console.log(classInfo.className +" "+ classInfo.instructor + " "+classInfo.students);
console.log(classInfo.details.semester + " " + classInfo.details.year);
let {className, students} = classInfo;
console.log(className + " " + students);
let { details:{semester, year}} = classInfo;
console.log(semester, year);
let [student1, student2, ...rest] = classRoster;
remainingstudents = rest;
console.log(student1 + " " + student2 + " " + remainingstudents);
