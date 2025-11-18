import axios from "axios";
import React from "react";
import { useState, useEffect } from "react";
import Api from "./Componants/Api.jsx";
import Effect from "./Componants/Effect.jsx";

const App = () => {
  //  async function getData(){
  //     const response=  await fetch("https://picsum.photos/v2/list?page=2&limit=10")
  //     const data= await response.json()
  //     console.log(data)
  //     // console.log(response);

  //   }

  // const [data, setData] = useState([]);

  // const getData = async () => {
  //   const respo = await axios.get(
  //     "https://picsum.photos/v2/list?page=2&limit=100"
  //   );
  //   console.log(respo.data);

  //   setData(respo.data);
  // };
  // useEffect(() => {
  //   getData();
  // }, []);

  return (
    // <div className="justify-center mx-auto p-10 items-center">
    //   <button
    //     onClick={getData}
    //     className="bg-emerald-500 px-4 py-2 rounded-full"
    //   >
    //     Gate Data
    //   </button>

    //   <div className="flex flex-wrap gap-5 justify-center items-center">
    //     {data.map((elem, idx) => (
    //       <div key={idx} className="mt-10">
    //         <img
    //           src={elem.download_url}
    //           alt={elem.author}
    //           className="h-38 w-38"
    //         />
    //         <h1>{elem.author}</h1>
    //       </div>
    //     ))}
    //   </div>
    //   <div className="flex justify-center items-center mt-4">
    //     <button className="mx-2 bg-amber-200 px-4 py-1 rounded-full text-white active:scale-95">
    //       Prev
    //     </button>
    //     <button className="mx-2 bg-amber-200 px-4 py-1 rounded-full text-white active:scale-95">
    //       Next
    //     </button>
    //   </div>
    // </div>
    <>
      <Api />
      {/* <Effect /> */}
    </>
  );
};

export default App;