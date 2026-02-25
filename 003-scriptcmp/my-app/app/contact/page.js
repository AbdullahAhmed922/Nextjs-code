import React from 'react'
import Script from 'next/script'
const page = () => {
    return (
        <div>
            <Script id="contact-alert">
                {'   alert("Welcome to Contact Page")'}
            </Script>

            page
        </div>
    )
}

export default page

export const metadata = {
    title: "Contact Us",
    description: "This is contact page description"
}