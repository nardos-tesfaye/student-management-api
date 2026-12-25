const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

let students = [
  { id: 1, name: "Abebe Bikila", department: "Software Engineering", year: 3 },
  { id: 2, name: "Selamawit Kebede", department: "Computer Science", year: 2 },
];
let nextId = 3;

app.get("/", (req, res) => {
  res.status(200).json({ message: "Student Management API is running" });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

function parseStudentId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res
      .status(400)
      .json({ error: "Invalid student ID. Must be a positive integer." });
  }
  req.studentID = id;
  next();
}

function validateStudentPayload(req, res, next) {
  const { name, department, year } = req.body;
  const parsedYear = Number(year);

  if (typeof name !== "string" || name.trim().length < 2) {
    return res
      .status(400)
      .json({ error: "Field 'name' must be at least 2 characters." });
  }
  if (typeof department !== "string" || department.trim().length < 2) {
    return res.status(400).json({ error: "Field 'department' is required." });
  }
  if (!Number.isInteger(parsedYear) || parsedYear < 1 || parsedYear > 6) {
    return res
      .status(400)
      .json({ error: "Field 'year' must be an integer between 1 and 6." });
  }

  req.validatedStudent = {
    name: name.trim(),
    department: department.trim(),
    year: parsedYear,
  };
  next();
}
