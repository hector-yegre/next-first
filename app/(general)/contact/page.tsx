import type { Metadata } from "next"

export const metadata: Metadata ={
    title: "Contact Page",
    description: "This is the contact page description",
    keywords: ["contact page", "contacto", "hector yegre", "...."], 
}

export default function ContactPage(){
    return <>
        <h1 className="text-7xl text-white text-center">Contact Page</h1>      
    </>
}