import Link from "next/link";

export default async function ArticlePage({ params, searchParams }) {
    const { articleid } = await params;
    const { lang } = await searchParams;
    return (
        <div>
            <h1>Articles Page</h1>
            <p>Article ID: <strong>{articleid}</strong></p>
            <p>Language: <strong>{lang || "Not specified"}</strong></p>

            <h2>Switch Language:</h2>
            <Link href={`/articles/${articleid}?lang=en`}>Articles in English</Link>
            <br />
            <Link href={`/articles/${articleid}?lang=fr`}>Articles in French</Link>
            <br />
            <Link href={`/articles/${articleid}?lang=es`}>Articles in Spanish</Link>
        </div>
    );
}