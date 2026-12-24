// Student Report Card Generator

var studentName = prompt("Enter Student Name:");
var studentClass = prompt("Enter Class:");
var rollNumber = prompt("Enter Roll Number:");
var totalSubjects = +prompt("Enter Total Number of Subjects:");

var totalMarksObtained = 0;
var maximumTotalMarks = totalSubjects * 100;
var marksList = "";

for (var i = 1; i <= totalSubjects; i++) {
  var subjectName = prompt("Enter Subject " + i + " Name:");
  var marks = +prompt("Enter Marks Obtained in " + subjectName + ":");
  totalMarksObtained = totalMarksObtained + marks;
  marksList = marksList + subjectName + ": " + marks + "<br>";
}

var percentage = (totalMarksObtained / maximumTotalMarks) * 100;

var result;
if (percentage >= 40) {
  result = "Pass";
} else {
  result = "Fail";
}

document.write("<h1>Report Card</h1>");
document.write("Student Name: " + studentName + "<br>");
document.write("Class: " + studentClass + "<br>");
document.write("Roll Number: " + rollNumber + "<br>");
document.write("Total Number of Subjects: " + totalSubjects + "<br><br>");
document.write("Marks Obtained in Each Subject:<br>" + marksList + "<br>");
document.write("Total Marks Obtained: " + totalMarksObtained + "<br>");
document.write("Maximum Total Marks: " + maximumTotalMarks + "<br>");
document.write("Percentage: " + percentage + "%<br>");
document.write("Examination Result: " + result);