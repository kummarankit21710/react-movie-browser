import React from "react";
// prettier-ignore
function Moviecard({movieObj,addToWatchList,watchList,removeFromWatchList,}) {

  const doesContain = (movieObj) => {
    for (let i = 0; i < watchList.length; i++) {
      if (watchList[i].id == movieObj.id) {
        return true;
      } 
      }
      return false;
      
    }
  

return (
  //  prettier-ignore
  <div
      className="h-[40vh] w-[200px] font-semibold bg-center bg-cover rounded-xl hover:scale-110 duration-300 hover:cursor-pointer flex flex-col justify-between items-end"
      // style={{ backgroundImage: `url(${movieObj.url})` }}
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movieObj.backdrop_path})`,
      }}
    >
      <div className="text-white w-full text-center text-xl p-2 rounded-lg bg-gray-500/60">
        {movieObj.title}
      </div>

      {doesContain(movieObj) ? (<div onClick={() => {removeFromWatchList(movieObj)}}>❌</div>) : (
        <div onClick={() => {addToWatchList(movieObj)}} className="m-4 flex justify-center items-center">💟</div>
      )};


    </div>
);
}

export default Moviecard;
