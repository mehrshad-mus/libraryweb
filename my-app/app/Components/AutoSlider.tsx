"use client"
import { GutendexResponse } from '../Types/type1';
import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type {Swiper as SwiperType} from "swiper"
import Image from 'next/image';
import Link from 'next/link';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
// import FetchData from '../Data/Category';

import './autoslider.css';

import { Autoplay, Pagination, Navigation } from 'swiper/modules';
type AutoSliderProp = {
    data : GutendexResponse
}

export default function App({data} : AutoSliderProp){

    // const [res , setRes] = useState<GutendexResponse>()

    

    // useEffect(() =>{
    //     async function Fetchdata() {
    //         const res = await fetch("https://gutendex.com/books/?page=1")
    //         const data : GutendexResponse = await res.json() 
    //         setRes(data)

    //         return{
    //             revalidate: 60
    //         }
    //     }
    //     Fetchdata()
    // },[])

    const res = data;

    const progressCircle = useRef<SVGSVGElement>(null);
    const progressContent = useRef<HTMLSpanElement>(null);

    const onAutoplayTimeLeft = (s : SwiperType, time : number, progress : number): void => {
        if (!progressCircle.current || !progressContent.current) return;
        progressCircle.current.style.setProperty('--progress', `${1 - progress}`);
        progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
    };
    return (
        <>
            <Swiper
                spaceBetween={5}
                slidesPerView={7}
                speed={2000}
                centeredSlides={false}
                autoplay={{
                    delay: 1500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                onAutoplayTimeLeft={onAutoplayTimeLeft}
                className="mySwiper"
            >
                {res? res.results.map((item,index) => {return(<SwiperSlide  key={index} ><Link className='h-full w-full' href={`./Detail/${item.id}`}><Image width={132} height={256} src={item.formats['image/jpeg']} alt="" /></Link></SwiperSlide>)}):null}
                
                <div className="autoplay-progress" slot="container-end">
                    <svg viewBox="0 0 48 48" ref={progressCircle}>
                        <circle cx="24" cy="24" r="20"></circle>
                    </svg>
                    <span ref={progressContent}></span>
                </div>
            </Swiper>
        </>
    );
}
