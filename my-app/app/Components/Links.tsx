"use client"
import { usePathname } from 'next/navigation'
import Link from "next/link";

export default function Links() {

    const pathname = usePathname()
    // console.log(pathname)
    const pagenumber = Number(pathname.replace("/" , ""))
    const nextPage = pagenumber  + 1
    const prevPage = pagenumber > 1 ? pagenumber-1 : 1
    // console.log(nextPage)
    // console.log(prevPage)

    return (
        <div className="flex gap-2 mb-20 w-full justify-center">
            <Link href={`/${prevPage}`} className="border-2 border-cyan-950 text-cyan-950 px-2 py-1 rounded-l-2xl hover:bg-cyan-950 hover:text-white">
                Prev Page
            </Link>
            <Link href={`/${nextPage}`} className="border-2 border-cyan-950 text-cyan-950 px-2 py-1 rounded-r-2xl hover:bg-cyan-950 hover:text-white">
                Next Page
            </Link>
        </div>
    );
    
}