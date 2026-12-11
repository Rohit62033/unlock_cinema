import MovieInfoHeader from
  "@/modules/public/showtime/components/MovieInfoHeader";

import StickyHeader from
  "@/modules/public/showtime/components/StickyHeader";
import TheatreList from "../components/TheatreList ";
import EmptyShows from "../components/EmptyShows ";
import AvailabilityLegend from "../components/AvailabilityLegend ";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useMovieShowtimes } from "../hooks/useMovieShowtime";
import MovieShowPageSkeleton from "../skeletons/MovieShowPageSkeleton";

const MovieShowPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  

  const { movieId } = useParams();

  const { city } = useSelector(
    (state) => state.location
  );

  // null means the user has not selected
  // a different date.
  const [selectedDate, setSelectedDate] =
    useState(null);

  const {
    data: response,
    isLoading,
    isFetching,
    error,
  } = useMovieShowtimes({
    movieId,
    city,
    date: selectedDate,
  });

  const pageData = response?.data;

  // Use the backend's default date until
  // the user selects another date.
  const activeDate =
    selectedDate ?? pageData?.selectedDate;

  const handleDateChange = (date) => {
    // If the user selects the default date,
    // keep the API date parameter null.
    setSelectedDate(
      date === pageData?.selectedDate ? null : date
    );
  };

 
const handleShowClick = (show) => {
  navigate(`/movies/${city}/${movieId}/${show.id}/seats`, {
    state: {
      backgroundLocation: {
        pathname: location.pathname,
        search: location.search,
        hash: location.hash,
      },
    },
  });
};


  if (isLoading || isFetching) {
    return <MovieShowPageSkeleton/>;
  }

  if (error) {
    return <div>Unable to load showtimes.</div>;
  }

  if (!pageData) {
    return 
  }

  console.log("movie showpage rendered");
  

  return (
    <div className="min-h-screen bg-[#f5f5f5]">

      <MovieInfoHeader
        movie={pageData.movie}
      />

      <StickyHeader
        dates={pageData.dates}
        selectedDate={activeDate}
        setSelectedDate={handleDateChange}
      />

      <AvailabilityLegend />

      {pageData.theatres.length > 0 ? (
        <TheatreList
          theatres={pageData.theatres}
          onShowClick={handleShowClick}
        />
      ) : (
        <EmptyShows />
      )}

      

    </div>
  );
};

export default MovieShowPage;
