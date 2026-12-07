import { DEFAULT_TIMEZONE } from '../../config/timezone.js';
import { redisService } from '../../utils/redisService.js';
import { movieRepository } from '../movies/movie.repo.js'
import { serializeShowtimePage } from "./serializers/showtime.serializer.js";
import { findMovieShowtimes } from "./showtime.repo.js";
import { parseDateKey } from "./utils/date.utils.js";
import { getShowtimeDateRange } from './utils/showtime-date.service.js';
import { showtimeCacheKeys } from './utils/showtimeCacheKeys.js';


export const getMovieShowtimes = async ({
  movieId,
  city,
  selectedDate = null,
}) => {

  const {
    dates,
    startDate,
    endDate,
    todayKey,
    lastDateKey,
  } = getShowtimeDateRange();

  // 1. Validate selected date
  if (
    selectedDate &&
    (selectedDate < todayKey || selectedDate > lastDateKey)
  ) {
    const error = new Error(
      `Date must be between ${todayKey} and ${lastDateKey}.`
    );

    error.statusCode = 400;
    throw error;
  }

  // 2. Validate calendar date
  if (selectedDate) {
    parseDateKey(selectedDate, DEFAULT_TIMEZONE);
  }

  // 3. Generate Redis cache key
  const cacheKey = showtimeCacheKeys.page({
    movieId,
    city,
    selectedDate: selectedDate ?? "all",
  });

  // 4. Try fetching from Redis
  let cachedShowtimes;

  try {
    // cachedShowtimes = await redisService.get(cacheKey);
    console.log("cached get");
    
  } catch (error) {
    console.error("Error fetching showtime cache:", error);
  }

  // 5. Return cached response if available
  if (cachedShowtimes) {
    console.log("cached matched");
    
    // return cachedShowtimes;
  }

  // 6. Fetch movie from MongoDB
  const movie =
    await movieRepository.findActiveMovieById(movieId);

  if (!movie) {
    throw errorFactory.movie.movieNotFound();
  }

  // 7. Fetch showtimes from MongoDB
  const shows = await findMovieShowtimes({
    movieId,
    city,
    startDate,
    endDate,
  });

  // 8. Serialize response
  const response = serializeShowtimePage({
    movie,
    shows,
    startDate,
    selectedDate,
    timezone: DEFAULT_TIMEZONE,
  });

  // 9. Store response in Redis
  try {
    // await redisService.set(
    //   cacheKey,
    //   response,
    //   120
    // );

    console.log("cached set ");
    
  } catch (error) {
    console.error("Error setting showtime cache:", error);
  }

  // 10. Return response
  return response;
};
