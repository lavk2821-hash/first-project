const express = require("express")

const app = express()

app.use(express.json())

//student data

let Students = [
    { 
       id: 1,
        name:"Shivam",
        age:22
    },

    {
        id: 2,
        name:"Shivam",
        age:22
    }
]

app.get("/Students",(req,res)=>{
    res.json("Students");
});

app.post("/Students" , (req,res)=>{

    const newStudents = req.body;

    Students.push(newStudents); 

    res.json({
        messege : "Students Added Sucessfully",
        students:newStudents
    });
});

app.listen(5000,()=>{
    console.log("server running");
});

const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Database Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234",      
    database: "studentsdb"
});

// Connect Database
db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
    } else {
        console.log("Database Connected");
    }
});

//  CREATE 

app.post("/add", (req, res) => {

    const { name, age } = req.body;

    const sql = "INSERT INTO students(name, age) VALUES (?, ?)";

    db.query(sql, [name, age], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Student Added Successfully"
        });

    });

});

//  READ 

app.get("/students", (req, res) => {

    const sql = "SELECT * FROM students";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

//  UPDATE 

app.put("/update/:id", (req, res) => {

    const id = req.params.id;

    const { name, age } = req.body;

    const sql = "UPDATE students SET name=?, age=? WHERE id=?";

    db.query(sql, [name, age, id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Student Updated Successfully"
        });

    });

});

//  DELETE 

app.delete("/delete/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM students WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Student Deleted Successfully"
        });

    });

});

// Server

app.listen(3000, () => {

    console.log("Server Running on Port 3000");

});
 