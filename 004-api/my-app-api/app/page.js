"use client"
import Image from "next/image";

export default function Home() {
  const handleClick = async() =>{
    let data={
      name:"Rida",
      age:22
    }
    let a = await fetch ('/api/add',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
    let res = await a.json()
    console.log (res)
  }
  return (
   <div>
    <h1>Send Data to API</h1>
    <button onClick={handleClick}>Send Data</button>
   </div>
  );
}
