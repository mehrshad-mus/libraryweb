import { Book } from "../Types/type1"
import Image from "next/image"
import { Sansita } from "next/font/google"

const sansita = Sansita({
    subsets: ["latin"],
    weight:"400",
    display : "swap"
})

export default function BookDetailWrapper(props : Book){
    return(

        <div className={`${sansita.className} w-full flex justify-center items-center mt-12`}>

            <div className="w-2/12">
                <Image width={200} height={300} src={props.formats["image/jpeg"]} alt="this is a photo" />
            </div>
            <div className="w-2/12 h-[200px] flex flex-col justify-center items-start gap-3 font-bold text-xl">
                {props.authors.map((autor,index) => 
                    {
                        return (
                            <div key={index} className="flex flex-col justify-center items-start gap-3  text-xl">
                                <p>autor :<span className="text-cyan-800 text-xl"> {autor.name}</span></p>
                                <p>birthday :<span className="text-cyan-800 text-xl">  {autor.birth_year}</span></p>
                            </div>
                        )
                    
                    })
                }
                <p>downloads : <span className="text-cyan-800 text-xl">{props.download_count}</span></p>
            </div>
            <div className="w-6/12 h-[250px] flex justify-end items-center">
                <div className="flex items-center justify-center flex-col text-[18px] gap-10 bg-cyan-50 w-2/3 h-full">
                    <div className="flex items-center justify-around w-full">
                        <span className="font-bold">Old price : <del className="text-gray-400"> ${props.id > 1000 ? props.id*10 / 100 : props.id*40 / 100}</del></span>
                        <p className="font-bold">New price : <span className="text-red-600"> ${props.id > 1000 ? props.id*8 / 100 : props.id*37 / 100}</span></p>
                    </div>
                    <div className="flex items-center justify-center flex-col gap-3">
                        <button className="bg-cyan-800 text-white w-64 h-10 rounded-lg hover:bg-white hover:text-cyan-800 hover:[box-shadow:0_0_20px_rgba(0,184,219,0.5)]">Add to Cart</button>
                        <button className="text-cyan-950 w-64 h-10 rounded-lg [box-shadow:0_0_20px_rgba(0,0,0,0.5)] hover:bg-cyan-800 hover:text-white">See the summary</button>
                    </div>
                </div>
            </div>
        </div>
    )

}