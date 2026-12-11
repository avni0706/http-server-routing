const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to my first backend server!'
    });
});

app.get('/about', (req, res) => {
    res.json({
        message: 'This is my first Nodejs backend project!',
        technology:"Node.js and Express",
        purpose:"Learning http server and routing"
    });
});

app.get('/students',(req, res) => {
    res.json({
        students: [
            {
                id: 1,
                name: "Aarav",
                course: "Computer Science"
            },
            {   
                id: 2,
                name: "Ananya",
                course: "Information Technology"            

            },
            {
                id: 3,
                name: "Rohan",
                course: "Electronics and Communication"
            }
        ]               
    });
});

app.use((req, res) => {
    res.status(404).json({
        error: "Route not found",
        message: " The requested resource could not be found."
    });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});