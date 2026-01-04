import { Metadata } from "next"

export const metadata: Metadata = {
    title: "About Page",
    description: "This is the about page description",
    keywords: ["about page", "informacion", "hector yegre", "...."],
}

export default function AboutPage() {
    
    return (
    <>
        <main className="flex flex-col item-center p-24">
            <span className="text-lg">Abpout page</span>
            <h1 className="text-7xl text-white text-center">About Page</h1>
        </main>
    </>
    )
}