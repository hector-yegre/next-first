import { Navbar } from "@/components/navbar/Navbar";



export default function GeneralLayout({
    children
}: { children: React.ReactNode }){
    return (
        <>
            <div className="p-8 text-white">
                <Navbar />
            </div>

            <main>{children}</main>
        </>
    )
}