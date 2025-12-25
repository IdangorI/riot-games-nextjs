import Image from 'next/image';
import styles from './play.module.css'

type props = {
    color: string
} 

export default function Play(prop: props) {
    return (
        <div style={{"--bg-play": prop.color} as React.CSSProperties} className="flex gap-0.5 items-center max-w-max">
            <button onClick={() => {alert("Типо игра запускается")}} className={`flex justify-center items-center gap-2 rounded-l-[10px] backdrop-blur-2xl p-2 pl-4 pr-4 cursor-pointer transition delay-125 ${styles.bg_play}`}>
                <Image 
                    src="/play-circle.svg"
                    alt="play-circle"
                    width={40}
                    height={40}
                />
                <span className="font-semibold text-3xl uppercase">play</span>
            </button>
            <button className={`flex justify-center items-center rounded-r-[10px] backdrop-blur-2xl p-2 cursor-pointer ${styles.bg_play} transition delay-125`}>
                <Image 
                    src="/arrow-down.svg"
                    alt="arrow-down"
                    width={40}
                    height={40}
                />
            </button>
        </div>
    );
}