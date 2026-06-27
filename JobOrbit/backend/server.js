const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/jobportal')
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));



// Register
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phoneno: { type: String, required: true },
  usertype: { type: String, enum: ['Recruiter', 'User'], required: true }, // New field
  otp: {type:String},
});
const User = mongoose.model('User', userSchema);


const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: "shah.meet0609@gmail.com",
    pass: "yirqtzxtbdkwtgnu",
  },
});


// Endpoint to initiate password reset
app.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  
  try {
    console.log('Email received:', email);
    
    const user = await User.findOne({ email });
    if (!user) {
      console.log('User not found');
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Log the found user
    console.log('User found:', user);
    
    // Generate OTP
     const otp = Math.floor(100000 + Math.random() * 900000).toString();
     
     console.log(otp);
     // Generates a 6-digit OTP
    user.otp = otp;
    await user.save();
    
    // Send OTP via email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Password Reset OTP',
      text: `Your OTP for password reset is ${otp}`,
    };
    
    await transporter.sendMail(mailOptions);
    console.log('OTP sent to email:', email);
    res.status(200).json({ message: 'OTP sent to your email' });
    
  } catch (error) {
    console.log('Error in forgot-password route:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});


// Endpoint to verify OTP and reset password
app.post('/reset-password', async (req, res) => {
  const { email, otp, newPassword } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if OTP matches
    // Check if OTP matches
    console.log('Stored OTP:', user.otp);  // Log stored OTP
    console.log('Entered OTP:', otp);      // Log entered OTP

    if (user.otp !== otp) {
        return res.status(400).json({ message: 'Invalid OTP' });
    }

    // Hash the new password
    const saltRounds = 10;
    user.password = await bcrypt.hash(newPassword, saltRounds);
     // Clear the OTP after use
    await user.save();
    user.otp = undefined;
    res.status(200).json({ message: 'Password reset successful' });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});


// Register Route
app.post('/register', async (req, res) => {
  const { username, email, password, phoneno, usertype } = req.body;

  try {
    // Check if the email already exists
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create and save the new user
    const newUser = new User({ username, email, password: hashedPassword, phoneno, usertype });
    await newUser.save();

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Error in /register:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// 
 Route
app.post('/Login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    const token = jwt.sign({ id: user._id, usertype: user.usertype }, 'secretkey');
    res.json({ token, usertype: user.usertype }); // Send usertype in response
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});


// Read all users
app.get('/users', async (req, res) => {
  const users = await User.find({ usertype: 'User' }, 'username email phoneno usertype');
    res.json(users);
});

const verifyToken = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(403).send("A token is required for authentication");
  
  jwt.verify(token, 'secretkey', (err, decoded) => {
      if (err) return res.status(401).send("Invalid Token");
      req.user = decoded; // Save decoded user data to request
      next();
  });
};

// Get User Profile
app.get('/profile', verifyToken, async (req, res) => {
  try {
      const user = await User.findById(req.user.id, 'username email phoneno usertype');
      if (!user) {
          return res.status(404).json({ message: 'User not found' });
      }
      res.json(user);
  } catch (error) {
      res.status(500).json({ message: 'Server error' });
  }
});

// Update User Profile

app.put('/profile', verifyToken, async (req, res) => {
  const { username, email, phoneno } = req.body;

  try {
      const updatedUser = await User.findByIdAndUpdate(
          req.user.id,
          { username, email, phoneno },
          { new: true, fields: 'username email phoneno usertype' }
      );

      if (!updatedUser) {
          return res.status(404).json({ message: 'User not found' });
      }

      res.json(updatedUser);
  } catch (error) {
      console.error('Error updating profile:', error); // Log the error
      res.status(500).json({ message: 'Server error' });
  }
});




// Define the job application schema with an added coverLetter field
const jobApplicationSchema = new mongoose.Schema({
  name: {
    type: String, required: true,
  },
  email: {
    type: String, required: true, lowercase: true, trim: true,
  },
  resume: {
    type: String, // Store the file path or URL of the resume
    required: true,
  },
  jobPosition: {
    type: String, required: true,
  },
  jobCompany: {
    type: String, required: true,
  },
  coverLetter: {
    type: String,
    maxlength: 200, // Maximum length constraint
  },
  status: {
    type: String, default: 'Applied', enum: ['Applied', 'Seen','Rejected','Selected'], // Enum to limit the status
  },
  createdAt: {
    type: Date, default: Date.now,
  },
});

// Create the Mongoose model
const JobApplication = mongoose.model('JobApplication', jobApplicationSchema);

// Setup multer for file uploads with a custom destination for the resume files
const upload = multer({
  dest: path.join(__dirname, 'public/resumes'), // Store resumes in the public/resumes directory
  fileFilter: (req, file, cb) => {
    // Only allow PDF files
    if (file.mimetype !== 'application/pdf') {
      return cb(new Error('Only PDF files are allowed.'));
    }
    cb(null, true);
  },
});

// Route for job applications
app.post('/api/apply', upload.single('resume'), async (req, res) => {
  const { name, email, jobPosition, jobCompany, coverLetter } = req.body;
  const resumePath = `/resumes/${req.file.filename}`; // Store the file path for the resume

  try {
    // Create a new application instance
    const application = new JobApplication({
      name,
      email,
      resume: resumePath, // Save the resume path relative to the public folder
      jobPosition,
      jobCompany,
      coverLetter, // Include the coverLetter field
    });

    // Save the application to the database
    await application.save();
    res.status(201).json({ message: 'Job application submitted successfully!' });
  } catch (error) {
    console.error('Error saving application:', error);
    res.status(500).json({ message: 'Error submitting job application.' });
  }
});

// Serve static files from the public directory
app.use('/resumes', express.static(path.join(__dirname, 'public/resumes')));

// Other routes...


//show application
app.get('/api/applications', async (req, res) => {
  const { company } = req.query;
  console.log('Company received in query:', company); // Log the received company

  try {
    // Case-insensitive search
    const applications = await JobApplication.find({
      jobCompany: { $regex: new RegExp(company, 'i') } // 'i' for case-insensitive match
    });
    res.status(200).json(applications);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ message: 'Error fetching job applications.' });
  }
});


// Route for updating the status to 'Accepted' or 'Rejected'
// 
// Route for viewing the resume and updating the status to 'Seen'
app.get('/api/applications/:id/view-resume', async (req, res) => {
  const { id } = req.params;

  try {
    // Find the application by its ID
    const application = await JobApplication.findById(id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found.' });
    }

    // Update the status to "Seen"
    application.status = 'Seen';
    await application.save();

    // Return a success message
    res.status(200).json({
      message: 'Resume viewed and status updated to "Seen".',
      application: application,
    });
  } catch (error) {
    console.error('Error viewing resume:', error);
    res.status(500).json({ message: 'Error updating status to "Seen".' });
  }

});

app.put('/api/applications/:id/update-status', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
  
    if (status !== 'Accepted' && status !== 'Rejected') {
      return res.status(400).json({ message: 'Invalid status. Must be "Accepted" or "Rejected".' });
    }
  
    try {
      const application = await JobApplication.findByIdAndUpdate(id, { status }, { new: true });
      
      if (!application) {
        return res.status(404).json({ message: 'Application not found.' });
      }
  
      res.status(200).json({
        message: 'Application status updated successfully',
        application,
      });
    } catch (error) {
      console.error('Error updating application status:', error);
      res.status(500).json({ message: 'Error updating application status', error });
    }
  });
  





// Start the server on port 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('Server running on http://localhost:5000');
});
