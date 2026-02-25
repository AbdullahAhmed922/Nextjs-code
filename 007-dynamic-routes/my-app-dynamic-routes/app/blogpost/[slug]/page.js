// import { notFound } from "next/navigation";

// const languages = ["python", "javascript", "ruby", "java", "csharp"];

// export default async function Page({ params }) {
//     throw new Error("Intentional Error for Testing");
//     const { slug } = await params;

//     if (languages.includes(slug)) {
//         return <div>Blog Post: {slug}</div>;
//     } else {
//         notFound();
//     }
// }

export default async function Page({ params }) {
    const { slug } = await params;
    return (
        <div>
            My Post: {slug}
        </div>
    );
}