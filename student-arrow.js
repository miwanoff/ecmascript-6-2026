let student = {
  name: "Nicol",
  age: 15,
  marks: [11, 11, 12],
  showMarks: function() {
    this.marks.forEach(
      mark => alert(this.name + ': ' + mark))
  }
    
};
student.showMarks();