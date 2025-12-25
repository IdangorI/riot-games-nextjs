'use client'

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type prop = { 
    activeId: string,
    isOpen: boolean
 };

export default function Navigation(props: prop) {
    const nativeClass = "flex gap-2 text-white invert items-center hover:text-black transition delay-125";
    const activeClass = "flex gap-2 text-white items-center";
    const [isOpen, setIsOpen] = useState(false);
    
    useEffect(() => {
        const active = document.getElementById(props.activeId);
        if (active != null) {
            active.className = activeClass;
        }
        setIsOpen(props.isOpen);
    }, [])

    return (
        <>
            <Link href="/sign_in" className="p-2 rounded-[10px] bg-neutral-300/40 hover:bg-neutral-300/60 transition delay-125 backdrop-blur-2xl absolute top-4 right-4 border border-white">
                <Image 
                    src="/profile.svg"
                    alt="profile"
                    width={25}
                    height={25}
                />
            </Link>
            <button onClick={() => {setIsOpen(!isOpen)}} className={`p-2 rounded-[10px] bg-neutral-300/40 hover:bg-neutral-300/60 transition delay-125 backdrop-blur-2xl absolute top-4 left-4 cursor-pointer border border-white ${isOpen ? "hidden" : "flex"}`}>
                <Image 
                    src="/navigation.svg"
                    alt="navigation"
                    width={25}
                    height={25}
                />
            </button>
            <div className={`h-screen p-12 items-start justify-between bg-neutral-900 flex-col font-sans gap-8 font-normal text-lg min-w-max overflow-clip ${isOpen ? "flex" : "hidden"}`}>
                <Image 
                    src="/navigation/logo.svg"
                    alt="logo"
                    width={165}
                    height={46.2}
                />
                <div className="flex flex-col gap-4">
                    <Link className={nativeClass} href="/" id="home">
                        <Image 
                            src="/navigation/home.svg"
                            alt="home"
                            width={25}
                            height={25}
                        />
                        <span>Home</span>
                    </Link>
                    <Link className={nativeClass} href="/lol" id="lol">
                        <Image 
                            src="/navigation/lol.svg"
                            alt="lol"
                            width={25}
                            height={25}
                        />
                        <span>League of Legends</span>
                    </Link>
                    <Link className={nativeClass} href="/tft" id="tft">
                        <Image 
                            src="/navigation/tft.svg"
                            alt="lol"
                            width={25}
                            height={25}
                        />
                        <span>Teamfight Tactics</span>
                    </Link>
                    <Link className={nativeClass} href="/lor" id="lor">
                        <Image 
                            src="/navigation/lor.svg"
                            alt="lol"
                            width={25}
                            height={25}
                        />
                        <span>Legends of Runeterra</span>
                    </Link>
                    <Link className={nativeClass} href="/wr" id="wr">
                        <Image 
                            src="/navigation/wr.svg"
                            alt="lol"
                            width={25}
                            height={25}
                        />
                        <span>LOL: Wild Rift</span>
                    </Link>
                    <Link className={nativeClass} href="/valorant" id="vl">
                        <Image 
                            src="/navigation/vl.svg"
                            alt="lol"
                            width={25}
                            height={25}
                        />
                        <span>Valorant</span>
                    </Link>
                </div>
                <button onClick={() => {setIsOpen(!isOpen)}} className="flex cursor-pointer">
                    <Image 
                        src="/exit.svg"
                        alt="exit"
                        width={24}
                        height={24}
                        className="invert hover:invert-0"
                    />
                </button>
            </div>
        </>
    );
}