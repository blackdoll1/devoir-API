const Movie = require('../movieModel.js');

// Controller: list all movies and get single movie
exports.list = function(req, res, next) {
  const data = Movie.getAll();
  res.json(data);
};

exports.get = function(req, res, next) {
  const movie = Movie.getById(req.params.id);
  if (!movie) return res.status(404).json({ error: 'Movie not found' });
  res.json(movie);
};
