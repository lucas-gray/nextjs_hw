"use client";

import Link from "next/link";

export default function Page() {
    return (
        <>
            <h1>GitHub Link</h1>
            <p>
                My group plans to create a "Wiki" for bicycle parts.
                Our primary technology will be MariaDB on the school server.
                We will store bike components inside the database and link compatible parts together.
                The front-end of the site will display the components and list the compatible parts.
            </p>
            <Link href="https://github.com/lucas-gray/nextjs_hw">GitHub Repository</Link>
        </>
    );
}
