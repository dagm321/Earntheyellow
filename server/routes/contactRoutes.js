const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

router.post('/', contactController.submitContact);
router.get('/', contactController.getAllContacts);
router.put('/:id/respond', contactController.markResponded);

module.exports = router;
