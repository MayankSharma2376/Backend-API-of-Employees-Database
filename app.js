const express = require("express")

const app = express()


const employeesRouter = require("./src/routes/employees.route")

app.use(express.json())


app.use("/api/v1/employees", employeesRouter)


//http://localhost:7000/api/v1/employees

module.exports = app