// import Image from "next/image";
// import Link from "next/link";
// export default function Home() {
//   return (
//   <>
//   <h1>Hello, Next.js!</h1>
//   <Link href="/blog">Blog</Link>
//   <Link href="/products">Products</Link>
//   <Link href="/articles/breaking-news?lang=en">Articles in English</Link>
//   <Link href="/articles/breaking-news?lang=fr">Articles in French</Link>
//   </>
//   );
// }
"use client";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
export default function Home() {
  const searchparams = useSearchParams()
  return (
  <>
  <div>
    Hey this is our page and blog is {searchparams.get("blog")} and utm source is {searchparams.get("utm_source")}
  </div>
  </>
  );
}
