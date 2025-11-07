"use client"
import { useState } from "react"
import Link from "next/link"
import { category } from "../Data/Category"
import { Pacifico } from "next/font/google"

const pacifico = Pacifico({
        subsets: ["latin"],    
        weight: "400",         
        display: "swap"
});

export function Header(){

    const [visible_allbookcategory , setVisible_allbookcategory] = useState<boolean>(false)
    const [visible_voicebookcategory , setVisible_voicebookcategory] = useState<boolean>(false)
    return(
         <header className="flex justify-center flex-col items-center gap-2.5 w-full h-16 md:h-34 border-b border-cyan-950">

                <section className="flex justify-between items-center w-full h-full md:w-10/12 md:h-1/2">

                    <h1 className={`${pacifico.className} text-3xl text-cyan-500 md:text-4xl`}>Gutenberg</h1>
                    
                    <div className="w-1/2 h-8 flex justify-center items-center md:w-1/2 md:h-10">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="w-12 h-full bg-[#f3f3f4] rounded-l-xl p-1 text-gray-400" viewBox="0 0 16 16">
                        <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
                        </svg>
                        <input type="text" placeholder={'search for book'} className="w-full h-full p-2 focus:outline-none focus:ring-0 placeholder:text-gray-400 bg-[#f3f3f4] border-[#e8e8e8] rounded-r-xl"/>
                    </div>

                    <button className="flex justify-around items-center gap-1 shadow-gray-300 hover:[box-shadow:0_0_20px_rgba(0,184,219,0.5)]  transition-shadow rounded-xl p-2 ">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="w-7 h-7 md:h-6 md:h-6" viewBox="0 0 16 16">
                        <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
                        </svg>
                        <Link href={"/LogiCart"} className="hidden md:block">SingIn/LogIn</Link>
                    </button>
                </section>

                <section className="hidden justify-between items-center w-10/12 h-1/2 md:flex">
                    <nav className="w-2/3 h-full lg:w-1/2">
                        <ul className= "w-full h-full flex justify-between items-center gap-2">
                            <li className="h-1/2 w-20 flex justify-center items-center gap-1
                                relative after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:bg-cyan-800 after:transition-all after:duration-300 hover:after:w-full hover:after:left-0">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="w-[18px] h-[18px]" viewBox="0 0 16 16">
                                <path d="M8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4.5a.5.5 0 0 0 .5-.5v-4h2v4a.5.5 0 0 0 .5.5H14a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM2.5 14V7.707l5.5-5.5 5.5 5.5V14H10v-4a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5v4z"/>
                                </svg>
                                <Link href={"/"}>Home</Link>
                            </li>
                            <li className="h-1/2 w-38 flex justify-center items-center gap-2
                                relative after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:bg-cyan-800 after:transition-all after:duration-300 hover:after:w-full hover:after:left-0"
                                onMouseEnter={()=>{setVisible_allbookcategory(true)}} onMouseLeave={()=>setVisible_allbookcategory(false)}
                                >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="w-5 h-5" viewBox="0 0 16 16">
                                <path d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783"/>
                                </svg>
                                <span>Electronic Book</span>

                                <div className={`${visible_allbookcategory ? "visible" : "invisible" } w-xl h-96 bg-white z-3 absolute top-[31px] shadow-2xl grid grid-cols-3 p-12`}>
                                    {category.map((item,index) => {
                                        return(<Link href={`/Books/${item}`} className="h-5 text-gray-400 hover:text-cyan-800 hover:font-bold cursor-pointer" key={index}>{item}</Link>)
                                    })}
                                </div>
                            </li>
                            <li className="h-1/2 w-31 flex justify-center items-center gap-2
                                relative after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:bg-cyan-800 after:transition-all after:duration-300 hover:after:w-full hover:after:left-0"
                                onMouseEnter={() =>{setVisible_voicebookcategory(true)}} onMouseLeave={() => {setVisible_voicebookcategory(false)}}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="w-5 h-5" viewBox="0 0 16 16">
                                <path d="M8 3a5 5 0 0 0-5 5v1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a6 6 0 1 1 12 0v5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1V8a5 5 0 0 0-5-5"/>
                                </svg>
                                <span>Voice Book</span>

                                <div className={`${visible_voicebookcategory ? "visible" : "invisible" } w-xl h-96 bg-white z-3 absolute top-[31px] shadow-2xl grid grid-cols-3 p-12`}>
                                    {category.map((item,index) => {
                                        return(<h3 className="h-5 text-gray-400 hover:text-cyan-800 hover:font-bold cursor-pointer" key={index}>{item}</h3>)
                                    })}
                                </div>
                            </li>
                            <li className="h-1/2 w-32 flex justify-center items-center gap-2 
                                relative after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:bg-cyan-800 after:transition-all after:duration-300 hover:after:w-full hover:after:left-0">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="w-[18px] h-[18px]" viewBox="0 0 16 16">
                                <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
                                <path d="M5.255 5.786a.237.237 0 0 0 .241.247h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286m1.557 5.763c0 .533.425.927 1.01.927.609 0 1.028-.394 1.028-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94"/>
                                </svg>
                                <span>Contact Us</span>
                            </li>
                        </ul>
                    </nav>
                    <div className="w-1/5 h-4/6 flex justify-center items-center text-white bg-cyan-800 rounded-[10px] cursor-pointer
                        hover:bg-white hover:[box-shadow:0_0_20px_rgba(0,0,0,0.3)] hover:text-cyan-800 hover:font-bold">
                        <p className="hidden lg:block">Download the <span className={`${pacifico.className} text-xl text-cyan-500`}> Gutenberg</span>  App</p>
                        <p className="text-[14px] lg:hidden"><span className={`${pacifico.className} text-[15px] text-cyan-500`}> Gutenberg</span> App</p>
                    </div>
                </section>
            </header>
    )
}