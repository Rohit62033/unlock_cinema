import mongoose from "mongoose";
import { HTTP_STATUS } from "../../../constants/httpStatus.js";
import { AppError } from "../../../errors/AppErrors.js";
import { ERROR_CODES } from "../../../errors/errorCodes.js";
import { ShowSeat } from "../showSeat/showSeat.model.js";
import { Show } from "./show.model.js"
import { movieRepository } from "../../movies/movie.repo.js";
import { redisService } from "../../../utils/redisService.js";
import { seatLayoutRepo } from "../../theatres/seatLayout/seatLayout.repo.js"
import { theatreRepository } from "../../theatres/theatre/theatre.repo.js";
import { screenRepository } from "../../theatres/screen/screen.repo.js";
import { showRepository } from "./show.repo.js";
import * as showSeatRepo from "../showSeat/showSeat.repo.js"
import { invalidateShowCaches } from "../../movies/shared/movie.cache.js";
import { invalidateShowtimePageCache } from "../../showtime/utils/showtimeCacheKeys.js";



export const createShowService = async (payload) => {
  const session = await mongoose.startSession();

  let show;
  let cityName;
  let movieId;

  try {
    session.startTransaction();

    // 1. Validate movie
    const movie =
      await movieRepository.findSchedulableMovie(
        payload.movie,
        session
      );

    if (!movie) {
      throw new AppError(
        "Movie is not available for scheduling",
        HTTP_STATUS.BAD_REQUEST,
        ERROR_CODES.BAD_REQUEST
      );
    }

    // 2. Validate theatre
    const theatre =
      await theatreRepository.findActiveTheatre(
        payload.theatre,
        session
      );

    if (!theatre) {
      throw new AppError(
        "Theatre is not available",
        HTTP_STATUS.BAD_REQUEST,
        ERROR_CODES.BAD_REQUEST
      );
    }

    // 3. Validate screen belongs to theatre
    const screen =
      await screenRepository.findAvailableScreen({
        screenId: payload.screen,
        theatreId: theatre._id,
        session,
      });

    if (!screen) {
      throw new AppError(
        "Screen is not available for this theatre",
        HTTP_STATUS.BAD_REQUEST,
        ERROR_CODES.BAD_REQUEST
      );
    }

    // 4. Validate showtime overlap
    const hasConflict =
      await showRepository.hasTimeConflict({
        screenId: screen._id,
        startTime: payload.startTime,
        endTime: payload.endTime,
        session,
      });

    console.log(hasConflict);


    if (hasConflict) {
      throw new AppError(
        "Another show is already scheduled during this time",
        HTTP_STATUS.CONFLICT,
        ERROR_CODES.CONFLICT
      );
    }

    // 5. Validate seat layout
    const layout =
      await seatLayoutRepo.findByScreen(
        screen._id,
        session
      );

    if (!layout) {
      throw new AppError(
        "Seat layout not found for this screen",
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.NOT_FOUND
      );
    }

    // 6. Create show
    show = await showRepository.create(
      {
        ...payload,
        theatre: theatre._id,
        screen: screen._id,
      },
      session
    );

    // 7. Generate show seats
    const showSeats = [];

    const multiplierMap = {
      Silver: 1,
      Gold: 1.5,
      Platinum: 2,
    };

    for (const row of layout.rows) {
      for (const seat of row.seats) {
        const multiplier =
          multiplierMap[seat.category] || 1;

        showSeats.push({
          show: show._id,
          seat: seat._id,
          seatNumber: seat.seatNumber,
          row: row.rowName,
          category: seat.category,
          price: Math.round(
            payload.basePrice * multiplier
          ),
          status: "available",
        });
      }
    }

    // 8. Create show seats
    await showSeatRepo.createMany(
      showSeats,
      session
    );

    // Capture invalidation information
    movieId = movie._id;
    cityName = theatre.city.name;

    // 9. Commit transaction
    await session.commitTransaction();

  } catch (error) {

    if (session.inTransaction()) {
      await session.abortTransaction();
    }

    throw error;

  } finally {
    await session.endSession();
  }

  // 10. Invalidate cache AFTER successful commit
  try {
    await Promise.all([
    invalidateShowCaches({
      redisService,
      movieId,
      cityName,
    }),

    invalidateShowtimePageCache({
      redisService,
      movieId,
      city: cityName,
    }),
  ]);
  } catch (cacheError) {
    // Database transaction has already committed.
    // Do not report show creation as failed.
    console.error(
      "Show created but cache invalidation failed",
      {
        showId: show._id,
        movieId,
        cityName,
        error: cacheError,
      }
    );
  }

  return show;
};


export const getShowByIdService = async (id) => {
  return await Show.findById(id).populate("movie theatre screen")
}

export const getShowsByMovieService = async (movieId) => {
  return await Show.find({ movie: movieId }).populate("theatre screen")
}

export const deleteShowService = async (showId) => {

  const show = await Show.findById(showId)
  if (!show) throw new AppError("Show not found", HTTP_STATUS.NOT_FOUND, ERROR_CODES.NOT_FOUND)

  await ShowSeat.deleteMany({
    show: showId
  })

  await Show.findByIdAndDelete(showId)
}