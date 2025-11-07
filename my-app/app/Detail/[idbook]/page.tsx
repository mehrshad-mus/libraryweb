import { GutendexResponse } from "@/app/Types/type1"
import BookDetailWrapper from "@/app/Components/BookdDetailWrapper"
import { DetailParam } from "@/app/Types/type1"
import { Boogaloo } from "next/font/google"
const boogaloo = Boogaloo({
    subsets: ["latin"],    
    weight: "400",         
    display: "swap"
});

export default async function Bookdetail({params}:DetailParam){


   
    const res = await fetch("https://gutendex.com/books/?page=1")
    const data : GutendexResponse = await res.json() 
    

    const {idbook} = await params
    
    return(
        <>
            {data ? data.results.map((item,index) => {return(item.id === Number(idbook) ? 
                <div  key={index} className="flex justify-center items-center flex-col w-full gap-32 mb-20">
                    <BookDetailWrapper id={item.id} formats={item.formats} authors={item.authors} download_count={item.download_count}/>
                    <div className={`${boogaloo.className} w-5/6 `}>
                        <h1 className="text-3xl text-cyan-900 text-center font-bold mb-9">About this book (Summery)</h1>
                        <div className="w-full text-3xl border-2 p-4 border-cyan-950 bg-cyan-50 rounded-xl">{item.summaries}</div>
                    </div>
                </div>:
                    null)}):null}
        </>
    )
}





























{/* <div className={`${sansita.className} w-full flex justify-center items-center mt-12`} key={index}>
                    <div className="w-2/12">
                        <Image width={200} height={300} src={item.formats["image/jpeg"]} alt="this is a photo" />
                    </div>
                    <div className="w-2/12 h-[200px] flex flex-col justify-center items-start gap-3 font-bold text-xl">
                        {item.authors.map((autor,index) => 
                            {
                                return (
                                    <div key={index} className="flex flex-col justify-center items-start gap-3  text-xl">
                                        <p>autor :<span className="text-cyan-800 text-xl"> {autor.name}</span></p>
                                        <p>birthday :<span className="text-cyan-800 text-xl">  {autor.birth_year}</span></p>
                                    </div>
                                )
                            
                            })
                        }
                        <p>downloads : <span className="text-cyan-800 text-xl">{item.download_count}</span></p>
                    </div>
                    <div className="w-6/12 h-[250px] flex justify-end items-center">
                        <div className="flex items-center justify-center flex-col text-[18px] gap-10 bg-cyan-50 w-2/3 h-full">
                            <div className="flex items-center justify-around w-full">
                                <span className="font-bold">Old price : <del className="text-gray-400"> ${item.id > 1000 ? item.id*10 / 100 : item.id*40 / 100}</del></span>
                                <p className="font-bold">New price : <span className="text-red-600"> ${item.id > 1000 ? item.id*8 / 100 : item.id*37 / 100}</span></p>
                            </div>
                            <div className="flex items-center justify-center flex-col gap-3">
                                <button className="bg-cyan-800 text-white w-64 h-10 rounded-lg hover:bg-white hover:text-cyan-800 hover:[box-shadow:0_0_20px_rgba(0,184,219,0.5)]">Add to Cart</button>
                                <button className="text-cyan-950 w-64 h-10 rounded-lg [box-shadow:0_0_20px_rgba(0,0,0,0.5)] hover:bg-cyan-800 hover:text-white">See the summary</button>
                            </div>
                        </div>
                    </div>
                </div> */}