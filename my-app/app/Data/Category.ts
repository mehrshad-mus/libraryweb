import { GutendexResponse } from "../Types/type1"
export const category = [
    "Literature",
    "Biographies",
    "History ",
    "Politics",
    "Sociology",
    "Philosophy",
    "Religion/Spirituality",
    "Short Stories",
    "Dramas",
    "Speeches",
]

export default async function FetchData(){
    const res = await fetch("https://gutendex.com/books/?page=1")
    const data : GutendexResponse = await res.json()
    return data
}