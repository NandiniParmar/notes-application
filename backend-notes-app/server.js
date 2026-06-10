const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const users = [];

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/register", (req,res) =>{
  const user = {
    id: Date.now(),
    fullName: req.body.fullName,
    email: req.body.email,
    password: req.body.password,
    confirmPassword: req.body.confirmPassword
  };

  users.push(user);
  res.status(200).json(user);
})

app.post("/login",(req,res) =>{
  const loggedInUser = {
    email: req.body.email,
    password: req.body.password,
  }

  const matchedUsers = users.filter((user) => user.email === loggedInUser.email && user.password === loggedInUser.password)

  if(matchedUsers.length === 0){
    return res.status(401).json({
      success:false,
      message: "Invalid credentials"
    })
  }

  res.status(200).json({
    success:true,
    message: "Login successful"
  })
})

app.listen(3001, () => {
  console.log("Server is running on port 3001");
});