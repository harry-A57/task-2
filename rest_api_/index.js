const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.post("/user", (req, res) => {

    const { name, email, role } = req.body;

    if (!name || name.trim() === "") {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).json({
            message: "Invalid email format"
        });
    }

    if (!role || role.trim() === "") {
        return res.status(400).json({
            message: "Role is required"
        });
    }

    res.status(200).json({
        message: "Validation successful",
        user: {
            name,
            email,
            role
        }
    });
});

app.listen(PORT, () => {
    console.log("Server Running on Port 3000");
});