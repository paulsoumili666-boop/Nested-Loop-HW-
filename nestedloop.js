const students = [
  {
    id: 1,
    name: "Rahul",
    subjects: [
      ["Math", "Algebra"],
      ["Science", "Physics"],
      ["English", "Grammar"]
    ]
  },
  {
    id: 2,
    name: "Amit",
    subjects: [
      ["History", "Ancient"],
      ["Geography", "Maps"]
    ]
  },
  {
    id: 3,
    name: "Priya",
    subjects: [
      ["Math", "Geometry"],
      ["Computer", "JS"],
      ["Physics", "Mechanics"]
    ]
  }
];
for (let i = 0; i < students.length; i++) {
  console.log(students[i].name);
  for (let i = 0; i < students.length; i++) {
    for (let j = 0; j < students[i].subjects.length; j++) {
    console.log(students[i].subjects[j]);
    }
}
}

