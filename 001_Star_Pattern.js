// We want to print a diamond pattern with 9 rows (5 rows up, 4 rows down)
const totalRows = 9;

for (let row = 1; row <= totalRows; row++) {
  let distanceFromMiddle = Math.abs(row - 5);

  let leadingSpaces = distanceFromMiddle;

  let innerSpaces = 8 - 2 * distanceFromMiddle;

  let line = "";
  for (let i = 0; i < leadingSpaces; i++) {
    line += " ";
  }

  line += "*";

  if (innerSpaces > 0) {
    for (let i = 0; i < innerSpaces; i++) {
      line += " ";
    }
    line += "*";
  }
  console.log(line);
}
