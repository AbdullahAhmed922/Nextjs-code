// export default async function Page({ params }) {
//     const { blog1, review1 } = await params;

//     return (
//         <main style={{ padding: 24 }}>
//             <h1>Review Page</h1>
//             <p>
//                 Blog: <strong>{blog1}</strong>
//             </p>
//             {(() => {
//                 const reviews = [
//                     { id: "1", author: "Ava", rating: 5, text: "Clear, practical, and easy to follow." },
//                     { id: "2", author: "Noah", rating: 4, text: "Good overview—could use a few more examples." },
//                     { id: "3", author: "Mia", rating: 3, text: "Helpful, but some sections felt a bit rushed." },
//                 ];

//                 return (
//                     <section style={{ margin: "16px 0" }}>
//                         <h2 style={{ marginBottom: 8 }}>Sample Reviews for “{blog1}”</h2>
//                         <ul style={{ margin: 0, paddingLeft: 18 }}>
//                             {reviews.map((r) => {
//                                 const isActive = String(r.id) === String(review1);
//                                 return (
//                                     <li key={r.id} style={{ marginBottom: 8 }}>
//                                         <strong>
//                                             {r.author} ({r.rating}/5)
//                                         </strong>
//                                         {isActive ? <em> — selected</em> : null}
//                                         <div>{r.text}</div>
//                                     </li>
//                                 );
//                             })}
//                         </ul>
//                     </section>
//                 );
//             })()}
//             <p>
//                 Review: <strong>{review1}</strong>
//             </p>
//         </main>
//     );
// }
export default async function Page({ params }) {
    const { blog1, review1 } = await params;

    const reviews = [
        { id: "1", author: "Ava", rating: 5, text: "Clear, practical, and easy to follow." },
        { id: "2", author: "Noah", rating: 4, text: "Good overview—could use a few more examples." },
        { id: "3", author: "Mia", rating: 3, text: "Helpful, but some sections felt a bit rushed." },
    ];

    return (
        <main style={{ padding: 24 }}>
            <h1>Review Page</h1>
            <p>Blog: <strong>{blog1}</strong></p>
            <p>Review: <strong>{review1}</strong></p>

            <section style={{ marginTop: 16 }}>
                <h2>Sample Reviews</h2>
                <div style={{ display: "grid", gap: 12, marginTop: 8 }}>
                    {reviews.map((r) => {
                        const isActive = String(r.id) === String(review1);
                        return (
                            <div
                                key={r.id}
                                style={{
                                    padding: 12,
                                    border: isActive ? "2px solid blue" : "1px solid #ccc",
                                    borderRadius: 8,
                                }}
                            >
                                <strong>{r.author} ({r.rating}/5)</strong>
                                {isActive ? <em> — selected</em> : null}
                                <div>{r.text}</div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}