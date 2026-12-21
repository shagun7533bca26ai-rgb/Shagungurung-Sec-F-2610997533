
let students = [
    { id: 1, name: "Aman", marks: 85, attendance: 90 },
    { id: 2, name: "Riya", marks: 55, attendance: 80 },
    { id: 3, name: "Karan", marks: 75, attendance: 95 },
    { id: 4, name: "Neha", marks: 40, attendance: 70 },
    { id: 5, name: "Rahul", marks: 90, attendance: 85 }
];


let student = students.find(s => s.id === 3);
console.log("Student with ID 3:");
console.log(student);

let names = students.map(s => s.name);
console.log("Student Names:");
console.log(names);

let passedStudents = students.filter(s => s.marks >= 60);
console.log("Students scoring 60 or more:");
console.log(passedStudents);

console.log("Student Name and Marks:");
students.forEach(s => {
    console.log(s.name, s.marks);
});

let totalMarks = students.reduce((total, s) => {
    return total + s.marks;
}, 0);

console.log("Total Marks:", totalMarks);

// 7. Use reduce() to calculate average marks
let averageMarks = totalMarks / students.length;
console.log("Average Marks:", averageMarks);
