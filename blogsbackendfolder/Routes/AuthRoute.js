const express = require("express");
const { loginUser, createUser } = require("../controllers/Authcontroller");


const router = express.Router();

router.post("/login", loginUser);
router.post("/signup", createUser);

module.exports = router;