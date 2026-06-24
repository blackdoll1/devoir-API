var express = require('express');
var router = express.Router();
var moviesController = require('../controllers/moviesController');

// GET /api/movies
router.get('/', moviesController.list);

// GET /api/movies/:id
router.get('/:id', moviesController.get);

module.exports = router;


