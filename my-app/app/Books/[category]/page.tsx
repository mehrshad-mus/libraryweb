import { CategoryParam } from "@/app/Types/type1"
import { GutendexResponse } from "@/app/Types/type1"
import Image from "next/image"

export default async function Category({params} : CategoryParam){
    const {category} = await params
    
    const res = await fetch("https://gutendex.com/books/?page=1")
    const data : GutendexResponse = await res.json() 



    return(
        <div>
            {
                data.results.map((item,index) => {
                    let flag = true
                    return(
                        item.bookshelves.map((cat) => {
                            if(cat.includes(category) && flag){
                                flag = false
                                return (
                                    <ul key={index}>
                                        <li><Image src={item.formats["image/jpeg"]} alt="this is a image" width={24} height={24}></Image></li>
                                        <li>{item.title}</li>
                                        <li>{item.authors.map((detail) => {return(detail.name)})}</li>
                                        <li>{item.id}</li>
                                        <br></br>
                                    </ul>
                                )}
                        })
                    )
                })            
            }
        </div>
    )
}