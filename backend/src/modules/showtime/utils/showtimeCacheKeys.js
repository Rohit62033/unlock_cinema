export const showtimeCacheKeys = {
  page: ({ movieId, city, selectedDate }) =>
    `showtimes:page:${movieId}:${city.toLowerCase()}:${selectedDate}`,

  movieCityPattern: ({ movieId, city }) =>
    `showtimes:page:${movieId}:${city?.toLowerCase()}:*`,
};

export const invalidateShowtimePageCache = async ({
  redisService,
  movieId,
  cityName,
}) => {
  
  const city = cityName?.toLowerCase()?.trim();
  try {
    const pattern = showtimeCacheKeys.movieCityPattern({
      movieId,
      city,
    });

    await redisService.deletePattern(pattern);
  } catch (error) {
    console.error("Error invalidating showtime page cache:", error);
  }
};