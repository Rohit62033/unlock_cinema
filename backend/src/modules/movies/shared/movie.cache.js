export const movieCacheKeys = {
  // Static movie information
  details: (movieId) =>
    `movie:${movieId}:details`,

  // Admin movie editing information
  editDetails: (movieId) =>
    `movie:${movieId}:edit`,

  // City-specific movie listings
  listing: ({
    city,
    language,
    genre,
    page,
    limit,
  }) =>
    [
      "movies",
      "listing",
      city?.toLowerCase().trim() || "",
      language || "all",
      genre || "all",
      page,
      limit,
    ].join(":"),

  // City-specific search
  search: (city, query) =>
       `movies:search:${city.toLowerCase().trim()}:${query}`,

  // City-specific trending movies
   trending: (city) =>
    `movies:trending:${city.toLowerCase().trim()}`,

  // Movie availability in a particular city
  availability: (movieId, city) =>
     `movie:${movieId}:availability:${city.toLowerCase().trim()}`,
};

export const invalidateShowCaches = async ({
  redisService,
  movieId,
  cityName,
}) => {

  const city = cityName.toLowerCase().trim();

  await Promise.all([

    redisService.deletePattern(
      `movies:listing:${city}:*`
    ),

    redisService.deletePattern(
      `movies:search:${city}:*`
    ),

    redisService.del(
      movieCacheKeys.trending(city)
    ),

    redisService.del(
      movieCacheKeys.availability(
        movieId,
        city
      )
    ),

  ]);

  console.log("show cache invalidation successfully performed");
  
};
/*
Operation	     Caches to invalidate

Create movie	  Movie listings, search, trending

Update movie	 Movie details, edit details, listings, search

Delete movie	Details, edit details, listings, search, trending

Create show	Listings, search, trending for that city; movie availability

Update show	Old and new city availability if city changes

Delete show	Listings, search, trending for affected city; movie availability

*/