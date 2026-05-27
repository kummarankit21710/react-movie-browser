import React, { useEffect, useState } from "react";
import axios from "axios";

function Banner() {
  const [bannerImage, setBannerImage] = useState("");
  const [title, setTitle] = useState("");

  // axios will return me a promise
  //axios will create node data ,it will serialize the response into JS Object and add that data in the data node

  useEffect(() => {
    axios
      .get(
        "https://api.themoviedb.org/3/trending/movie/day?api_key=d3c70e1d425b36f25ca25075825ea0b1&language=en-US",
      )
      .then((response) => {
        //console.log(response);
        // In axios ur needed js object will always be response.data
        //console.log("Films", response.data);
        //console.log("Film", response.data.results[0]);
        const firstMovie = response.data.results[0];
        const firstMoveTitle = firstMovie.title;
        const firstMoviePoster = firstMovie.backdrop_path;
        // this is base url- https://image.tmdb.org/t/p/original
        setBannerImage(
          `https://image.tmdb.org/t/p/original${firstMoviePoster}`,
        );
        setTitle(firstMoveTitle);
      });
  }, []);

  return (
    <div
      className="h-[20vh] md:h-[75vh] bg-cover bg-center flex items-end"
      style={{
        backgroundImage: `url(${bannerImage})`,
      }}
    >
      <div className=" text-yellow-400 text-3xl w-full text-center ">
        {title}
      </div>
    </div>
  );
}

export default Banner;
