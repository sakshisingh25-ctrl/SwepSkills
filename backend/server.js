// import express from "express";
// const app = express();
// function myMiddleware(req, res, next) {
//     console.log("Middleware executed!");
//     next();
// }
// app.use(myMiddleware);
// app.get("/students/:id",(req,res)=> {
//     console.log(req.params.id);
//     console.log(req.query.course);
//     console.log(req.query.year);
//     res.send("Student details fetched successfully!");
// });
// app.listen(3000,()=>{
//     console.log("Server is running on port 3000")})

// import express from "express";
// const app = express();
// function studentLogger(req, res, next) {
//     console.log("student is accessing the server");
//     next();
// }
// app.use(studentLogger);
// app.get("/students",(req,res)=> {
//     console.log(req.params.id);
//     console.log(req.query.course);
//     console.log(req.query.year);
//     res.send("Welcome to student portal!");
// });
// app.listen(3000,()=>{
//     console.log("Server is running on port 3000")})

// import express from "express"
// function work (req,res,next){
//     const hasAccess = false;
//     if (hasAccess){
//         next();
//     }else{
//         res.send("Access denied!")
//     }
// }
// app.get("/dashboard",(req,res)=>{
//     console.log("Welcome to Dashboard!")
// })
//Router//
// import express from "express";

// const router = express.Router();

// router.use((req, res, next) => {
//     console.log("Student router accessed");
//     next();
// });

// router.get("/students", (req, res) => {
//     res.send("Student list");
// });

// app.use("/api", router);


// function errorHandler(err, req, res, next) {
//     res.status(500).send("Something went wrong!");
// }

// import express from "express"
// const app=express();
// function requestLogger(req, res, next) {
//     console.log(req.method);
//     console.log(req.url);
//     next();
// }
// app.use(requestLogger);
// app.get("/courses",(req,res)=>{
//    res.send("Available Courses")
// })
// app.listen (3000,()=>{
//     console.log("login successful")
// })
// const app= express()
// function checkStudent(req,res,next){
//     console.log("checking student access")
//     next();
// }
// app.get("/profile",checkStudent,(req,res)=>{
//         res.send("student profile")
// })
// app.get("/courses",(req,res)=>{
//         res.send("Avaliable Courses")
// }) 
// app.listen(3000,()=>{
//     console.log("login successful")
// })

// const studentRouter = express.Router();
// function checkvalue(req,res,next){
//     console.log("student router accessed")
//     next();
// }
// studentRouter.use(checkvalue)
// studentRouter.get("/profile",(req,res)=>{
//     res.send("welcome student!")
// })
// import express from "express";

// const app = express();

// app.get("/students", (req, res, next) => {
//     const error = new Error("Database connection failed");
//     next(error);
// });

// // Error-handling middleware
// app.use((err, req, res, next) => {
//     console.log(err.message);
//     res.status(500).send("Something went wrong!");
// });

// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });

// import express from "express"
// const app = express()
// const studentRouter = express.Router()
// function checkStudent(req,res,next){
//     console.log("checking students")
//     next();
// }
// studentRouter.use(checkStudent)
// app.use("/students",studentRouter)
// studentRouter.get("/profile",(req,res)=>{
//     res.send("welcome Student!")
// })
// app.listen(3000,()=>{
//     console.log("server running on port 3000")
// // });


//Rest APIS//
// import express from "express"
// const students = [
//     { id: 1, name: "Sakshi", course: "BCA" },
//     { id: 2, name: "Rahul", course: "B.Com" },
//     { id: 3, name: "Priya", course: "MCA" }
// ];
// const app = express()
// app.use(express.json());
// app.get("/students/:id",(req,res)=>{
//     const student = students.find(
//     student => student.id === Number(req.params.id)
// )
// if (student === undefined){
//     return res.status(404).json({
//         message:"student not found "
//     });
// }
//   res.json(student)
// });
// app.listen(3000,()=>{
//     console.log("server running on port 3000")
// })

import pool from "./db.js";
import express from "express";

const app = express();

app.use(express.json());

// GET all students from PostgreSQL
app.get("/students", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM students"
        );

        res.status(200).json(result.rows);

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to fetch students"
        });
    }
});
app.post("/students", async (req, res) => {
    const { name, email, course } = req.body;
    if (!name.trim()){
        return res.status(400).json({
            message:"Name is required"
        })
    }
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
        message: "Invalid student ID"
    });
    }
    if (!email || !email.includes("@")) {
    return res.status(400).json({
        message: "Please enter a valid email"
    });
    }
    if (!course || !course.trim()) {
    return res.status(400).json({
        message: "Please enter a valid course"
    });
    }
    try {
        const result = await pool.query(
            `INSERT INTO students(name, email, course)
            VALUES($1, $2, $3)
            RETURNING *`,
            [name, email, course]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error.message);
        if (error.code === "23505") {
        return res.status(409).json({
            message: "Email already exists"
        });
    }
        res.status(500).json({
            message: "Failed to create students"
        })
    }
})
// PUT - Update student course
// app.put("/students/:id", async (req, res) => {
//     const id = req.params.id;
//     const course = req.body.course;

//     try {
//         const result = await pool.query(
//             `UPDATE students
//              SET course = $1
//              WHERE id = $2
//              RETURNING *`,
//             [course, id]
//         );

//         if (result.rows.length === 0) {
//             return res.status(404).json({
//                 message: "Student not found"
//             });
//         }

//         res.status(200).json(result.rows[0]);

//     } catch (error) {
//         console.error(error.message);
//         res.status(500).json({
//             message: "Failed to update student"
//         });
//     }
// });
app.delete("/students/:id", async(req,res)=>{
    const id = req.params.id;
    try{
        const result = await pool.query(
            `DELETE FROM students
            WHERE id= $1
            RETURNING *`,
            [id]
        );
        res.status(200).json({
            message : "student has deleted",
            student : result.rows[0]
        })
    }catch(error){
         console.error(error.message);
        res.status(500).json({
            message: "Failed to update student",
        });
    }
})
app.listen(3000, () => {
    console.log("Server running on port 3000");
});

