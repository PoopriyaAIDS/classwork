const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
dotenv.config()
const connectDB = require("./config/db")
const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const taskRoutes = require("./routes/taskRoutes");
const teamRoutes = require("./routes/teamRoutes");
const projectRoutes = require("./routes/projectRoutes");
const errormiddleware = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratelimitmiddleware")
const app = express()
connectDB()
const allowedorigins = [
    "http://localhost:5173",
    "https://classwork-two-xi.vercel.app"

]
const corsOptions = {
    origin: function(origin, callback){
        if(!origin){
            return callback(null, true)
        }if(allowedorigins.includes(origin)){
            callback(null, true);
        }else{
            callback(new Error ("Not allowed by CORS"))
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeader : ["Content-type", "Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())
app.use(limiter)
app.use("/api/users", userRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/tasks", taskRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/projects", projectRoutes);
app.use(errormiddleware)
app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    })
})
app.listen(5001, () => {
    console.log("Server is running on port 5001")
})