let students = [
    {
        id: 1,
        name: "Nguyễn Văn A",
        gender: "nam",
        age: 20,
        mark: 8
    },
    {
        id: 2,
        name: "Nguyễn B",
        gender: "nữ",
        age: 21,
        mark: 9
    }
];

let maxStudent = students[0];

for (let i = 1; i < students.length; i++) {
    if (students[i].mark > maxStudent.mark) {
        maxStudent = students[i];
    }
}

console.log("Học sinh có điểm cao nhất:");
console.log(maxStudent);