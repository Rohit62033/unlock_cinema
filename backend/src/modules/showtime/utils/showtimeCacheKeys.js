export const showtimeCacheKeys = {
  page: ({ movieId, city, selectedDate }) =>
    `showtimes:page:${movieId}:${city.toLowerCase()}:${selectedDate}`,
};