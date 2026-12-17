//Global mock for movieService to be used in tests
module.exports = {
  searchMovies: jest.fn().mockResolvedValue([]),
  getMovieDetails: jest.fn().mockResolvedValue({}),
  getTrendingMovies: jest.fn().mockResolvedValue([]),
  getUpcomingMovies: jest.fn().mockResolvedValue([]),
  getMoviesByGenre: jest.fn().mockResolvedValue([]),
};
