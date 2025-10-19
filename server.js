// Server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import studentSchema from "./Module/student.js";
import teacherSchema from "./Module/teacher.js";
import enquirySchema from "./Module/Enquiry.js";
import contactSchema from "./Module/Contact.js";
import newsSchema from "./Module/News.js";

const app = express();
//const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Route
app.get("/", (req, res) => {
  res.send("Congrats! Server is running with Nodemon + Express + MongoDB");
});

// // MongoDB connect
// mongoose
//   .connect("mongodb://127.0.0.1:27017/school_sphere")
//   .then(() => console.log("MongoDB Connected Successufully."))
//   .catch((err) => console.error("❌ MongoDB Error:", err));

let isConnected = false;

async function connectToMongoDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/school_sphere");
    isConnected = true;
    console.log("MongoDB Connected Successfully.");
  } catch (error) {
    console.error("❌ MongoDB Error:", error);
  }
}

// add middleware
app.use(async (req, res, next) => {
  if (!isConnected) {
    await connectToMongoDB();
  }
  next();
});

// Add Enquiry
app.post("/addenquiry", (req, res) => {
  enquirySchema
    .create(req.body)
    .then((re) => res.json(re))
    .catch((er) => res.json(er));
});

// Add Contact
app.post("/addcontact", (req, res) => {
  contactSchema
    .create(req.body)
    .then((re) => res.json(re))
    .catch((err) => res.json(err));
});

// Add Latest News
app.post("/addnews", (req, res) => {
  newsSchema
    .create(req.body)
    .then((re) => res.json(re))
    .catch((err) => res.json(err));
});

// Add Students
app.post("/addstudents", (req, res) => {
  studentSchema
    .create(req.body)
    .then((re) => res.json(re))
    .catch((err) => res.json(err));
});

// Add Teachers
app.post("/addteachers", (req, res) => {
  teacherSchema
    .create(req.body)
    .then((re) => res.json(re))
    .catch((err) => res.json(err));
});

// show Teachers
app.get("/teachersdetails", (req, res) => {
  teacherSchema
    .find()
    .then((re) => res.json(re))
    .catch((err) => res.json(err));
});

// show Enquiry
app.get("/showenquiry", (req, res) => {
  enquirySchema
    .find()
    .then((p) => res.json(p))
    .catch((err) => res.json(err));
});

// show Contact
app.get("/showcontact", (req, res) => {
  contactSchema
    .find()
    .then((p) => res.json(p))
    .catch((err) => res.json(err));
});

// Show News
app.get("/shownews", (req, res) => {
  newsSchema
    .find()
    .then((p) => res.json(p))
    .catch((err) => res.json(err));
});

// show Students
app.get("/showstudents", (req, res) => {
  studentSchema
    .find()
    .then((re) => res.json(re))
    .catch((err) => res.json(err));
});

// Delete Students
app.delete("/deletestudent/:id", (req, res) => {
  const id = req.params.id;
  studentSchema
    .findByIdAndDelete({ _id: id })
    .then((re) =>
      res.status(200).send({ message: "Record deleted Successfully." })
    )
    .catch((err) => res.json(err));
});

// Delete Teachers
app.delete("/deleteteacher/:id", (req, res) => {
  const id = req.params.id;
  teacherSchema
    .findByIdAndDelete({ _id: id })
    .then((re) =>
      res.status(200).send({ message: "Record deleted Successfully." })
    )
    .catch((err) => res.json(err));
});

// get Details of single Student
app.get("/getstudent/:id", (req, res) => {
  const id = req.params.id;

  studentSchema
    .findById(id)
    .then((student) => {
      if (student) {
        res.send(student);
      } else {
        res.send({ message: "No student found!" });
      }
    })
    .catch((err) => {
      res.send({ message: "Error fetching student", error: err });
    });
});

// get Details of single Teacher
app.get("/getteacher/:id", (req, res) => {
  const id = req.params.id;

  teacherSchema
    .findById(id)
    .then((teacher) => {
      if (teacher) {
        res.send(teacher);
      } else {
        res.send({ message: "No student found!" });
      }
    })
    .catch((err) => {
      res.send({ message: "Error fetching student", error: err });
    });
});

// Update Students
app.put("/updatestudent/:id", (req, res) => {
  const id = req.params.id;

  studentSchema
    .findByIdAndUpdate(
      { _id: id },
      {
        name: req.body.name,
        email: req.body.email,
        age: req.body.age,
        gender: req.body.gender,
        contact: req.body.contact,
        cls: req.body.cls,
      },
      { new: true } // optional: return updated document
    )
    .then((result) => {
      if (!result) {
        return res
          .status(404)
          .json({ success: false, message: "Student not found" });
      }
      res.json({
        success: true,
        message: "Student updated successfully",
        data: result,
      });
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: "Error updating student",
        error: err.message,
      });
    });
});

// Get Single Student by ID
app.get("/singlestudent/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const student = await studentSchema.findById(id);

    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    res.json(student);
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching student",
      error: err.message,
    });
  }
});

// Update Teachers
app.put("/updateteacher/:id", (req, res) => {
  const id = req.params.id;

  teacherSchema
    .findByIdAndUpdate(
      { _id: id },
      {
        name: req.body.name,
        email: req.body.email,
        specialization: req.body.specialization,
        contact: req.body.contact,
        qualification: req.body.qualification,
      },
      { new: true } // optional: return updated document
    )
    .then((result) => {
      if (!result) {
        return res
          .status(404)
          .json({ success: false, message: "Teacher not found" });
      }
      res.json({
        success: true,
        message: "Teacher updated successfully",
        data: result,
      });
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: "Error updating teacher",
        error: err.message,
      });
    });
});

// Get Single Teacher by ID
app.get("/singleteacher/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const teacher = await teacherSchema.findById(id);

    if (!teacher) {
      return res
        .status(404)
        .json({ success: false, message: "Teacher not found" });
    }

    res.json(teacher);
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching teacher",
      error: err.message,
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server started at http://localhost:${PORT}`);
});

export default app;
