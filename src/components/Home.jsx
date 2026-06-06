// rfce- shorcut to get boiler code for functional component , but for this u should have extension installed React/Redux/React-Native snippets by dsznajder

import React from "react";
import Banner from "./Banner";
import Movies from "./Movies";
import Counter from "./Counter";

function Home() {
  return (
    <div>
      <Banner />
      <Movies />
      {/* <Counter /> */}
    </div>
  );
}

export default Home;
