import Image from "next/image";
import { BooksParam } from "../Types/type1";
import { GutendexResponse } from "../Types/type1";
import Links from "../Components/Links";
import BookDetailWrapper from "../Components/BookdDetailWrapper";

export default async function Books({ params }: BooksParam) {
    const {id} = await params;

    const res = await fetch(`https://gutendex.com/books/?page=${id}`);
    const data: GutendexResponse = await res.json();

    // console.log(id)

    return (
        <div>
            {data ? data.results.map((item,index) => {
                return(
                    <div key={index} className="w-[1400px] mb-15 p-5 border-b-2 border-cyan-900">
                        <BookDetailWrapper key={index} id={item.id} download_count={item.download_count} authors={item.authors} formats={item.formats}/>
                    </div>
                )
            }): null}
            <Links></Links>
        </div>
    );
}
