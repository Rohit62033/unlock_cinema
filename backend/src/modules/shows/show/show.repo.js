
import mongoose from "mongoose";
import { HTTP_STATUS } from "../../../constants/httpStatus.js";
import { AppError } from "../../../errors/AppErrors.js";
import { ERROR_CODES } from "../../../errors/errorCodes.js";
import { Show } from "./show.model.js";



export const showRepository = {

  // Create a new show
  async create(payload, session = null) {
    const [show] = await Show.create(
      [payload],
      session ? { session } : undefined
    );

    return show;
  },

  // Check whether another show overlaps on the same screen
  async hasTimeConflict({
    screenId,
    startTime,
    endTime,
    session,
  }) {
    console.log(screenId);


    try {
      const conflict = await Show.exists({
        screen: new mongoose.Types.ObjectId(
          screenId
        ),
        status: {
          $in: ["SCHEDULED", "LIVE"],
        },
        isDeleted: false,

        startTime: {
          $lt: endTime,
        },

        endTime: {
          $gt: startTime,
        },
      }).session(session);

      return Boolean(conflict);

    } catch (error) {
      throw new AppError(
        "Failed to validate showtime availability",
        HTTP_STATUS.INTERNAL_SERVER_ERROR,
        ERROR_CODES.DATABASE_ERROR
      );
    }
  },

}
