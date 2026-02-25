import Link from "next/link"

export default function NotFound(){
    return(
        <div className="flex justify-center flex-col items-center h-screen gap-5">

        <h1 className="text-4xl font-bold ">Custom 404 - Page Not Found</h1>
        <p className="text-gray-400">Could not found the requested Page</p>
        <Link href ="/" className="text-blue-500">Go to Home</Link>
        </div>
    )
}