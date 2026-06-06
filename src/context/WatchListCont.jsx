import { createContext, useState, useEffect } from "react";

const WatchListContext = createContext();
// to provide a context we have to create a provider component

export default function WatchListContextWrapper({ children }) {
  const [watchList, setWatchList] = useState([]);

  useEffect(() => {
    const moviesFromLocalStorage = JSON.parse(localStorage.getItem("movies"));
    if (moviesFromLocalStorage) {
      setWatchList(moviesFromLocalStorage);
    }
  }, []);

  const addToWatchList = (movieObj) => {
    const updatedWatchList = [...watchList, movieObj]; // or watchList.concat(movieObj)
    setWatchList(updatedWatchList);
    localStorage.setItem("movies", JSON.stringify(updatedWatchList));
  };

  const removeFromWatchList = (movieObj) => {
    const filteredWatchList = watchList.filter((movie) => {
      return movie.id !== movieObj.id;
    });
    //And filter() keeps only those elements for which callback returns true
    // return all those movies whoes id is not equal to movieObj.id therefore we are removing that movie which is in watchlist.
    setWatchList(filteredWatchList);
    localStorage.setItem("movies", JSON.stringify(filteredWatchList));
  };

  // below value attribute will accept a object
  return (
    //prettier-ignore
    <WatchListContext.Provider value={{addToWatchList,removeFromWatchList,watchList,setWatchList}}>
    {children}
    </WatchListContext.Provider>
  );
}

export { WatchListContext };
// as u know component name should be pascal case and anything between the componrent will become the child component
{
  /* <Comp1>
  <NestedComp1 />
</Comp1>; */
}
