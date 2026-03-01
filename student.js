let student = {
  fname: "Nicol",
  age: 15,
  marks: [11, 11, 12],
  showMarks () {
    alert(this.fname);
    //alert(`${this.fname}!`);
    this.marks.forEach(
      function (mark) {
        alert(this.fname + ": " + mark);
      }.bind(this),
    );
  },
};

student.showMarks();
