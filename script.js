//Part 1 & 5
let student = {
    name: "Keziah",
    age: 21,
    enrolled: true,
    courses: ["CPAN 113", "CPAN 111", "WRIT 120"],
    info: function() {
        console.log("Name: " + this.name, "Age: " + this.age);
    },
    addCourse: function() {
        (courses.push("WRIT 100"));
    },
    totalCourses: function() {
        (console.log(courses.length));
    }
}

//Part 2
let jsonString = JSON.stringify(student);
console.log(jsonString);

let jsonObj = JSON.parse(jsonString);
console.log(jsonObj);

//Part 3
let { name, courses } = student;
console.log(name);
console.log(courses);

let scores = [58, 29, 87, 98];
let [first, second] = scores;
console.log(first);
console.log(second);

//Part 4
let copiedstudent = {...student};
let modifiedstudent = {...copiedstudent, graduationYear: 2028};
console.log(modifiedstudent);

let moreCourses = ["CPAN 134", "CPAN 116", "CPAN 133"];
let combinedCourses = [...courses, ...moreCourses];
console.log(combinedCourses);