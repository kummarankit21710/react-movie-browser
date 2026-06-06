import React, { useState, useEffect, useContext } from "react";
import Pagination from "./Pagination";
import Moviecard from "./Moviecard";
import axios from "axios";
import { WatchListContext } from "../context/WatchListCont";

function Movies() {
  // prettier - ignore;
  /*const [movies, setMovies] = useState([
    {
      url: `https://www.shutterstock.com/blog/wp-content/uploads/sites/5/2020/07/trendy-background-ideas-cover.jpg`,
      title: "Movie 1",
    },
    {
      url: `https://www.shutterstock.com/blog/wp-content/uploads/sites/5/2020/07/trendy-background-ideas-cover.jpg`,
      title: "Movie 2",
    },
    {
      url: `https://www.shutterstock.com/blog/wp-content/uploads/sites/5/2020/07/trendy-background-ideas-cover.jpg`,
      title: "Movie 3",
    },
    {
      url: `https://www.shutterstock.com/blog/wp-content/uploads/sites/5/2020/07/trendy-background-ideas-cover.jpg`,
      title: "Movie 4",
    },
    {
      url: `https://www.shutterstock.com/blog/wp-content/uploads/sites/5/2020/07/trendy-background-ideas-cover.jpg`,
      title: "Movie 5",
    },
  ]);*/

  const [movies, setMovies] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  //const [watchList, setWatchList] = useState([]);
  // const data = useContext(WatchListContext);
  // console.log("data", data); // return an object containing all property name
  // here just give name of prop which you want it will come to that only order of element not matter
  const { watchList, addToWatchList, setWatchlist, removeFromWatchList } =
    useContext(WatchListContext);

  /*useEffect(() => {
    const moviesFromLocalStorage = JSON.parse(localStorage.getItem("movies"));
    if (moviesFromLocalStorage) {
      setWatchList(moviesFromLocalStorage);
    }
  }, []);*/

  /*const addToWatchList = (movieObj) => {
    const updatedWatchList = [...watchList, movieObj]; // or watchList.concat(movieObj)
    setWatchList(updatedWatchList);
    localStorage.setItem("movies", JSON.stringify(updatedWatchList));
  };*/

  /*const removeFromWatchList = (movieObj) => {
    const filteredWatchList = watchList.filter((movie) => {
      return movie.id !== movieObj.id;
    });
    //And filter() keeps only those elements for which callback returns true
    // return all those movies whoes id is not equal to movieObj.id therefore we are removing that movie which is in watchlist.
    setWatchList(filteredWatchList);
    localStorage.setItem("movies", JSON.stringify(filteredWatchList));
  };

  console.log("Watchlist", watchList);
  */

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/trending/movie/day?api_key=d3c70e1d425b36f25ca25075825ea0b1&language=en-US&page=${pageNo}`,
      )
      .then((response) => {
        //console.log("Films", response.data.results);
        // response.data.results is an array having collection of object
        setMovies(response.data.results);
      });
  }, [pageNo]);

  const handleNext = () => {
    setPageNo(pageNo + 1);
  };

  const handlePrevious = () => {
    if (pageNo == 1) {
      setPageNo(1);
    } else {
      setPageNo(pageNo - 1);
    }
  };

  return (
    <div>
      <div className="text-2xl font-bold text-center m-5">
        <h1>Trending Movies</h1>
      </div>

      <div className="flex justify-evenly flex-wrap gap-8">
        {movies.map((movieObj) => {
          return (
            <Moviecard
              movieObj={movieObj}
              addToWatchList={addToWatchList}
              watchList={watchList}
              removeFromWatchList={removeFromWatchList}
            />
          );
        })}
      </div>

      <Pagination
        nextPagefn={handleNext}
        previousPagefn={handlePrevious}
        pageNumber={pageNo}
      />
    </div>
  );
}

export default Movies;
