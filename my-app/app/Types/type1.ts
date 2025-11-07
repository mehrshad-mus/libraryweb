export type Author = {
    name: string;
    birth_year: number | null;
    death_year: number | null;
};

export type Formats ={
    "image/jpeg" : string
}

export type Book = {
    title ?: string,
    id : number ,
    authors : Author[],
    formats : Formats,
    bookshelves ?:string[]
    summaries ?: string
    download_count : number
}

export type GutendexResponse  = {
    results : Book[]
}

export type BooksParam = {
    params : {
        id : string;
    };
};

export type CategoryParam = {
    params :{
        category : string;
    };
}

export type DetailParam ={
    params : {
        idbook: string;
    }
}