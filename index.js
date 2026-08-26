const express = require("express");
const app = express();
const  DB  = require("./database").connectDB;

DB();


app.use(express.json());

app.use("/api/users", require("./routers/userRouter"));
app.use("/api/Library", require("./routers/libraryRouter"));
app.use("/api/books", require("./routers/bookRouter"));
app.use("/api/workshop" , require("./routers/workshopRouter"));
app.use("/api/reservation" ,require("./routers/reservationRouter"));
app.use ("/api/feedback", require("./routers/feedbackRouter"));
app.use("/api/subscription" ,require("./routers/subscriptionRouter"));


app.listen(3001, ()=> {
 console.log("Server is running on port 3001");
});


