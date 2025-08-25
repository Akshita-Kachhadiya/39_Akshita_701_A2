const express = require('express');
const ejs = require('ejs');
const { body, validationResult } = require('express-validator');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;

// Set up EJS as the template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const session = require('express-session');

app.use(session({
  secret: 'your-secret-key', // change this to a secure random string
  resave: false,
  saveUninitialized: true
}));


// Setup static file serving for uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Set up Multer for file upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './uploads');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Serve the registration form
app.get('/submit', (req, res) => {
    res.render('form', { errors: {}, formData: {} });
});

app.post('/submit',
    upload.fields([{ name: 'profilePic' }, { name: 'otherPics' }]),
    // validation middlewares here individually
    body('username').notEmpty().withMessage('Username is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('confirmPassword').custom((value, { req }) => value === req.body.password).withMessage('Passwords do not match'),
    body('email').isEmail().withMessage('Invalid email'),
    body('gender').isIn(['male', 'female']).withMessage('Please select a gender'),
    body('hobbies').custom(value => Array.isArray(value) && value.length > 0).withMessage('Select at least one hobby'),
    (req, res) => {
        const errors = validationResult(req);
        const formData = req.body;
        if (!errors.isEmpty()) {
            return res.render('form', { errors: errors.mapped(), formData });
        }
        const profilePicPath = req.files.profilePic[0].path;
        const otherPicsPaths = req.files.otherPics.map(file => file.path);
        req.session.userData = { formData, profilePicPath, otherPicsPaths };

        res.render('form-success', { formData, profilePicPath, otherPicsPaths });
    }
);


app.get('/download', (req, res) => {
    if (!req.session.userData) {
        return res.status(400).send('No user data available for download');
    }

    const { formData, profilePicPath, otherPicsPaths } = req.session.userData;

    const userData = {
        username: formData.username,
        email: formData.email,
        gender: formData.gender,
        hobbies: formData.hobbies,
        profilePicPath,
        otherPicsPaths
    };

    const jsonData = JSON.stringify(userData, null, 2);
    const filePath = './uploads/userData.json';

    fs.writeFile(filePath, jsonData, (err) => {
        if (err) {
            return res.status(500).send('Error creating the download file');
        }

        res.download(filePath, 'userData.json', (err) => {
            if (err) {
                res.status(500).send('Error downloading the file');
            } else {
                fs.unlinkSync(filePath); // Clean up the file after download
            }
        });
    });
});


app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
