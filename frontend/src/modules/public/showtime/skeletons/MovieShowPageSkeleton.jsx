import React from 'react'


const MovieShowtimesSkeleton = () => {
  return (
    <div className="min-h-dvh w-full bg-white ">

      {/* Movie Info Header Skeleton */}
      <div className="bg-white border-b ">
        <div className="w-full max-w-7xl mx-auto px-2 md:px-6 lg:px-8 py-3 md:py-6 ">

          {/* Movie title */}
          <div className="h-6 md:h-9 w-3/4 md:w-96 bg-gray-200 rounded shimmer" />

          {/* Movie tags */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            {[110, 65, 75, 85, 65].map((width, index) => (
              <div
                key={index}
                style={{ width }}
                className="h-5 rounded-full bg-gray-200 shimmer"
              />
            ))}
          </div>

        </div>
      </div>


      {/* Sticky Header Skeleton */}
      <div className=" top-0 z-40 bg-white">

        {/* Date Scroller */}
        <div className="w-full max-w-7xl mx-auto px-2 md:px-6 lg:px-8 py-3 md:py-6 flex items-center gap-3 px-4 py-3 overflow-hidden">

          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className=" shrink-0 w-14  h-16 rounded-lg bg-gray-200 shimmer"
            />
          ))}

        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 px-3.5 py-3 border-t overflow-hidden w-full max-w-7xl mx-auto px-2 md:px-6 lg:px-8 py-3 md:py-6">

          {[85, 100, 90, 110].map((width, index) => (
            <div
              key={index}
              style={{ width }}
              className="h-5 flex-shrink-0 rounded-full bg-gray-200 shimmer"
            />
          ))}

        </div>

      </div>


      {/* Availability Legend Skeleton */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-3 flex justify-end gap-5">

          {[1, 2].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gray-300 shimmer" />
              <div className="w-16 h-2 rounded bg-gray-200 ashimmer" />
            </div>
          ))}

        </div>
      </div>


      {/* Theatre List Skeleton */}
      <section className="max-w-7xl mx-auto px-3 md:px-6 py-5 space-y-4">

        {Array.from({ length: 3 }).map((_, index) => (
          <TheatreCardSkeleton key={index} />
        ))}

      </section>

    </div>
  );
};

export default MovieShowtimesSkeleton;


const TheatreCardSkeleton = () => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-5">

      {/* Theatre information */}
      <div className="flex flex-col md:flex-row md:justify-between gap-4">

        <div className="space-y-3 flex-1">

          {/* Theatre name */}
          <div className="h-5 w-52 bg-gray-200 rounded shimmer" />

          {/* Theatre location */}
          <div className="h-3 w-36 bg-gray-200 rounded shimmer" />

          {/* Facilities / features */}
          <div className="flex gap-2 pt-1">
            <div className="h-5 w-20 rounded bg-gray-200 shimmer" />
            <div className="h-5 w-24 rounded bg-gray-200 shimmer" />
          </div>

        </div>

        {/* Favourite / additional action placeholder */}
        <div className="hidden md:block">
          <div className="h-7 w-7 rounded-full bg-gray-200 shimmer" />
        </div>

      </div>


      {/* Divider */}
      <div className="border-t border-gray-100 my-4" />


      {/* Showtime buttons */}
      <div className="flex flex-wrap gap-3">

        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="
              w-[100px]
              h-[52px]
              rounded-md
              border
              border-gray-200
              bg-gray-100
              shimmer
            "
          />
        ))}

      </div>

    </div>
  );
};


