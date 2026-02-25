export default async function Page({ params }) {
    const { blog1 } = await params;
    
    return (
        <div>
            <h1>Blog Details</h1>
            <p>Blog ID: {blog1}</p>
        </div>
    );
}