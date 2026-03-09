const express = require("express");
const cors = require("cors");

const connectDB = require("./db");
const User = require("./models/User");

const app = express();

// middleware
app.use(express.json());
app.use(cors());

// connect database
connectDB();


// ================= REGISTER =================
app.post("/api/register", async (req, res) => {

  try{

    const { name, email, password } = req.body;

    // check if user already exists
    const existingUser = await User.findOne({ email });

    if(existingUser){
      return res.json({
        success:false,
        message:"User already exists"
      });
    }

    // create new user
    const user = new User({
      name,
      email,
      password
    });

    await user.save();

    res.json({
      success:true,
      message:"User Registered Successfully"
    });

  }catch(error){
    console.log(error);

    res.status(500).json({
      success:false,
      message:"Server Error"
    });
  }

});


// ================= LOGIN =================
app.post("/api/login", async (req,res)=>{

  try{

    const {email,password} = req.body;

    const user = await User.findOne({email});

    if(!user){
      return res.json({
        success:false,
        message:"User not found"
      });
    }

    if(user.password !== password){
      return res.json({
        success:false,
        message:"Incorrect password"
      });
    }

    res.json({
      success:true,
      message:"Login successful",
      user:user
    });

  }catch(error){
    console.log(error);

    res.status(500).json({
      success:false,
      message:"Server error"
    });
  }

});


// ================= SERVER =================
app.listen(5000, () => {
  console.log("Server running on port 5000");
});