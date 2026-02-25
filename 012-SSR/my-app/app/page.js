
import Image from "next/image";
import styles from './style/Home.module.css'
export default function Home() {
  // const data = await fetch('https://api.vercel.app/blog',{cache :'no-store'})
  // const posts = await data.json()
  // console.log("The id is",process.env.ID)
  return (
    // <ul>
    //   {posts.map((post)=>{
    //     return  <li key={post.id}>{post.title}</li>
    //   })}
    // </ul>

    <div className={styles.red}>
      thisis home page
      <div>
        this is id {process.env.ID} and this is secret {process.env.SECRET}
      </div>
    </div>

  );
}
