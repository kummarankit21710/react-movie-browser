import React from "react";

function Pagination({ nextPagefn, previousPagefn, pageNumber }) {
  return (
    <div className="bg-gray-400 p-4 h-[50px] w-full mt-8 flex justify-center gap-2">
      <div onClick={previousPagefn} className="px-8 hover:cursor-pointer">
        <i className=" fa-solid fa fa-arrow-left"></i>
      </div>

      <div>{pageNumber}</div>

      <div onClick={nextPagefn} className="px-8 hover:cursor-pointer ">
        <i className="fa-solid fa fa-arrow-right "></i>
      </div>
    </div>
  );
}

export default Pagination;
