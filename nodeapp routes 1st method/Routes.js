const express = require('express');
const router = express.Router();
const Controller = require('./controller');

// post get put delete
router.post('/post',Controller.createuser);

// get
router.get('/',Controller.readUsers)

// put
router.put('/:id',Controller.updateUsers);

// Delete
router.delete('/:id',Controller.deleteuser)

module.exports = router