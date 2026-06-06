import React from "react";
import { useState, useEffect, useContext } from "react";
import genreids from "../constants"; // by default if we not mention file name it will take index.js file
import { WatchListContext } from "../context/WatchListCont";

function WatchList() {
  //prettier-ignore

  //const [watchList,setWatchList]=useState([]);
  //watchlistcontext will return an object as we do destructuring of object
  const {watchList,setWatchList}=useContext(WatchListContext);
  const [search, setSearch] = useState("");
  const [genreList, setGenreList] = useState([
    "All Genres",
    "Thriller",
    "Action",
  ]);
  const [currGenre, setCurrGenre] = useState("All Genres");

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleFilter = (genre) => {
    setCurrGenre(genre);
  };

  // useEffect(() => {
  //   const moviesFromLocalStorage = JSON.parse(localStorage.getItem("movies"));
  //   if (moviesFromLocalStorage) {
  //     setWatchList(moviesFromLocalStorage);
  //   }
  // }, []);

  useEffect(() => {
    //there can be 10 movies belonging to thriller,action,comedy
    // temp will be array
    let temp = watchList.map((movie) => {
      return genreids[movie.genre_ids[0]];
    });
    temp = new Set(temp);
    setGenreList(["All Genres", ...temp]);
  }, [watchList]);

  const genre = (genre_id) => {
    return genreids[genre_id];
  };

  // Understand logic for handle fn later
  const handleAscendingRatings = () => {
    //console.log("handleAscendingRating");
    const sortAscending = watchList.sort((movieObjA, movieObjB) => {
      return movieObjA.vote_average - movieObjB.vote_average;
    }); // since browser do inplace sorting therefore we used spread operator
    setWatchList([...sortAscending]);
  };

  const handleDescendingRatings = () => {
    //console.log("handleDescendingRating");
    const sortDescending = watchList.sort((movieObjA, movieObjB) => {
      return movieObjB.vote_average - movieObjA.vote_average;
    });
    setWatchList([...sortDescending]);
  };

  return (
    //prettier-ignore
    <>
      <div className="flex justify-center m-4 gap-2">
         {genreList.map((genre)=>{
          const isActive = currGenre==genre;
          const baseStyles= "flex justify-center items-center h-[3rem] w-[8rem] rounded-lg text-white font-bold hover:cursor-pointer ";
          const bgColor= isActive ? "bg-blue-400" : "bg-gray-400/50";
          return (<div onClick={()=>handleFilter(genre)} className={`${baseStyles} ${bgColor}`}>{genre}</div>)

         })}
      </div>

      <div className="flex justify-center my-10">
        <input 
        placeholder="Search Movie" 
        className="h-[3rem] w-[18rem] bg-gray-200 px-4 outline-none border border-gray-300"
        type="text"
        value={search}
        onChange={handleSearch}
         />  
      </div>
      <div className="overflow-hidden rounded-lg border border-gray-200 shadow-md m-5">
        <table className="w-full border-collapse bg-white text-left text-sm text-gray-500">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-4 font-medium text-gray-900">Name</th>
              <th>
                <div className="flex">
                  <div>
                    {/* <i onClick={handleAscendingRatings} className="fa-solid fa-arrow-up mx-1 hover:cursor-pointer bg-red-400 p-2"></i> */}
                    <button onClick={handleAscendingRatings} className=" mx-1 hover:cursor-pointer p-2 font-extrabold">↑</button>
                    Ratings
                    {/* <i onClick={handleDescendingRatings} className="fa-solid fa-arrow-down mx-1 hover:cursor-pointer bg-red-400 p-2"></i> */}
                    <button onClick={handleDescendingRatings} className="mx-1 hover:cursor-pointer p-2 font-extrabold">↓</button>
                  </div>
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
          <tbody className="divide-y divide-gray-200 border-t border-gray-100">
            {watchList
            .filter((movie)=>{
              if(currGenre==="All Genres"){
                return true;
              } else{
                return genreids[movie.genre_ids[0]]== currGenre;
              }
            })
            .filter((movie)=>{
              return movie.title.toLowerCase().includes(search.toLowerCase())
            })
            .map((movie)=>{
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
