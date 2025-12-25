import Image from "next/image";
import Navigation from "./components/layout/navigation.component";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex bg-[url('/home-bg.svg')] h-screen w-screen bg-center bg-cover bg-no-repeat font-sans font-normal flex-col sm:flex-row">
      <Navigation activeId="home" isOpen={true}/>
      <main className="flex flex-col w-full gap-20 overflow-auto max-w-7xl p-8 mt-8">
        <div className="max-w-max max-h-max">
          <div className="flex flex-col gap-8">
            <div className="flex relative max-w-max items-center">
              <Image 
                src="/rectangle.svg"
                alt="rectangle"
                width={325}
                height={25}
              />
              <Image 
                src="/home/worlds.svg"
                alt="worlds"
                width={85}
                height={20}
                className="absolute right-[65%] left-[35%]"
              />
            </div>
            <div className="flex flex-col">
              <h1 className="font-semibold text-xl text-wrap max-w-sm">The Pinnacle of Esports Competition Is Back</h1>
              <p className="font-light text-[16px]">Don’t miss a second of the action at LOLESPORTS.COM</p>
            </div>
            <a href="#" className="bg-red-500 p-2 pl-12 pr-12 max-w-max rounded-[2.5px] hover:bg-red-700 transition delay-125">Watch now</a>
          </div>
        </div>
        <div className="flex w-full h-full gap-4 justify-between">
          <div className="flex flex-col gap-8">
            <h1 className="font-semibold text-xl">News</h1>
            <div className="grid grid-cols-2 max-w-max gap-4">
              <div className="flex flex-col bg-neutral-900 rounded-[5px] gap-2">
                <Image 
                  src="/home/news-1.png"
                  alt="news-1"
                  width={355}
                  height={193}
                />
                <div className="flex flex-col p-4 gap-4">
                  <div className="flex relative max-w-max items-center">
                    <Image 
                      src="/rectangle.svg"
                      alt="rectangle"
                      width={165}
                      height={13}
                    />
                    <span className="font-semibold text-[8px] uppercase line-clamp-4 absolute left-[30%]">New Music Band</span>
                  </div>
                  <span className="text-[16px] font-extralight"><strong className="font-bold">Heartsteel:</strong> Music boy band project</span>
                  <a href="#" className="font-extralight text-[12px] max-w-max p-2 pl-8 pr-8 border border-white rounded-[2.5px] hover:bg-white hover:text-black transition delay-125">/ Learn more</a>
                </div>
              </div>
              <div className="flex flex-col bg-neutral-900 rounded-[5px] gap-2">
                <Image 
                  src="/home/news-2.png"
                  alt="news-2"
                  width={355}
                  height={193}
                />
                <div className="flex flex-col p-4 gap-4">
                  <div className="flex relative max-w-max items-center">
                    <Image 
                      src="/rectangle.svg"
                      alt="rectangle"
                      width={165}
                      height={13}
                    />
                    <span className="font-semibold text-[8px] uppercase line-clamp-4 absolute left-[28%]">Champion reveral</span>
                  </div>
                  <span className="text-[16px] font-extralight"><strong className="font-bold">Briar:</strong> The Restrained Hunger</span>
                  <a href="#" className="font-extralight text-[12px] max-w-max p-2 pl-8 pr-8 border border-white rounded-[2.5px] hover:bg-white hover:text-black transition delay-125">/ Learn more</a>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <h1 className="font-semibold text-xl">Quick access</h1>
            <div className="flex flex-col gap-4">
              <Link href="/lol">
                <Image 
                  src="/home/quick-1.png"
                  alt="quick-1"
                  width={160}
                  height={90}
                />
              </Link>
              <Link href="/tft">
                <Image 
                  src="/home/quick-2.png"
                  alt="quick-2"
                  width={160}
                  height={90}
                />
              </Link>
              <Link href="/valorant">
                <Image 
                  src="/home/quick-3.png"
                  alt="quick-3"
                  width={160}
                  height={90}
                />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
