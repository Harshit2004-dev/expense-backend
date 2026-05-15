
// https://chatgpt.com/c/69fd78b6-bad4-83e8-a30d-ce74ed558530
const express = require('express')
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const transactionRoutes =require('./routes/transactionRoutes');
const { protect } = require('./middleware/authMiddleware');
require('dotenv').config();
const cors = require('cors');

const PORTNO =process.env.PORTNO;


// mongoose.connect('mongodb://127.0.0.1:27017/userDB')
//   .then(() => console.log("MongoDB connected"))
//   .catch(err => console.log(err));

const app = express();

app.use(cors());
app.use(express.json()); 

connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);

// protected route
app.get('/dashboard', protect, (req, res) => {

  res.json({
    message: "Welcome to Dashboard",
    user: req.user
  });

});

app.listen(PORTNO,()=>{
    console.log(`serevr is listening on http://localhost:${PORTNO}`);
})


  




















