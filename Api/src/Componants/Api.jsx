import axios from "axios";
import React from "react";
import { useState, useEffect } from "react";

const Api = () => {
  //  async function getData(){
  //     const response=  await fetch("https://picsum.photos/v2/list?page=2&limit=10")
  //     const data= await response.json()
  //     console.log(data)
  //     // console.log(response);

  //   }

  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    const respo = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=6`
    );
    setUserData(respo.data);
  };

  useEffect(() => {
    getData();
  },[index]);

  let printUserData = "Loading";

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => {
      return (
        <div key={idx}>
          <img
            src={elem.download_url}
            alt={elem.author}
            className="h-64 w-[400px] object-cover rounded-2xl"
          />
        </div>
      );
    });
  }

  return (
    <div className="justify-center mx-auto p-10 items-center">
      {/* <button
        onClick={getData}
        className="bg-emerald-500 px-4 py-2 rounded-full active:scale-95"
      >
        Gate Data
      </button> */}
      
      <div className="gap-5 justify-center flex flex-wrap ">
        {printUserData}
      </div>
      <div className="mt-4 justify-center items-center mx-auto flex gap-3">
        <button
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
              setUserData([])
            }
          }}
          className="bg-pink-400 px-4 py-1 rounded-full active:scale-95"
        >
          prev
        </button>
        <h1>page {index}</h1>
        <button
          onClick={() => {setIndex(index + 1)
            setUserData([])
          }}
          className="bg-pink-400 px-4 py-1 rounded-full active:scale-95"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Api;