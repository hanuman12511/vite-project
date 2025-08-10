const express = require('express');
const { userController } = require('../controllers/userController');
const route = express.Router();

route.post('/login',userController)


module.exports = route