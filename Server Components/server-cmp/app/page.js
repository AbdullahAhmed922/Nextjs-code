// "use client";
import fs from "fs/promises"
import Navbar from "@/component/Navbar";
// import { useState } from "react";
export default function Home() {
  // const [count, setcount] = useState(0)

  
  console.log("Reading a file on the server...");
  let a =fs.readFile("data.json","utf-8")
  a.then(e=>{console.log(e)})
  return (
    <div>
      <Navbar />
      I am component 
      {/* {count}
      <button onClick={() => setcount(count + 1)}>Increment</button> */}
    </div>
  );
}
