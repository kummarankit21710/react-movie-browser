import React from "react";
import { useState, useEffect } from "react";
import genreids from "../constants"; // by default if we not mention file name it will take index.js file

function WatchList() {
  //prettier-ignore

  const [watchList,setWatchList]=useState([]);

  useEffect(() => {
    const moviesFromLocalStorage = JSON.parse(localStorage.getItem("movies"));
    if (moviesFromLocalStorage) {
      setWatchList(moviesFromLocalStorage);
    }
  }, []);

  const genre = (genre_id) => {
    return genreids[genre_id];
  };

  return (
    //prettier-ignore
    <>
      <div className="overflow-hidden rounded-lg border border-gray-200 shadow-md m-5">
        <table className="w-full border-collapse bg-white text-left text-sm text-gray-500">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-4 font-medium text-gray-900">Name</th>
              <th>
                <div className="flex">
                  <div>Ratings</div>
                </div>
              </th>
              <th>
                <div className="flex">
                  <div>Popularity</div>
                </div>
              </th>
              <th>
                <div className="flex">
                  <div>Genre</div>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-grey-200 border-t border-gray-100">
            {watchList.map((movie)=>{
              return (
                <tr className="hover:bg-gray-50" key={movie.id}>
                  <td className="flex items-center px-6 py-4 font-normal text-gray-900 gap-4">
                    <img
                      className="h-[6rem] w-[10rem] object-fit object-cover rounded-r-lg"
                      src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                      alt="img"
                    />
                    <div className="font-medium text-gray-700 text-sm">
                      {movie.title}
                    </div>
                  </td>
                  <td className="pl-6 py-4">{movie.vote_average}</td>
                  <td className="pl-6 py-4">{movie.popularity}</td>
                  <td className="pl-2 py-4">{genre(movie.genre_ids[0])}</td>
                </tr> )
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default WatchList;
