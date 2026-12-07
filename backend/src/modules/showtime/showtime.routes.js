import express from "express"
import { getMovieShowtimes } from "./showtime.controller.js";

const router = express.Router();

router.get(
  "/movie/:movieId/showtimes",getMovieShowtimes
)

export default router 