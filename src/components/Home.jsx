// rfce- shorcut to get boiler code for functional component , but for this u should have extension installed React/Redux/React-Native snippets by dsznajder

import React from "react";
import Banner from "./Banner";
import Movies from "./Movies";

function Home() {
  return (
    <div>
      <Banner />
      <Movies />
    </div>
  );
}

export default Home;
