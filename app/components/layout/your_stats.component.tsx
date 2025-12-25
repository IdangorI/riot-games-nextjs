interface blockData {
    name: string,
    data: string
}

type props = {
    firstBlockData: blockData,
    secondBlockData: blockData
}

export default function YourStats(prop: props) {
    return (
        <div className="flex flex-col gap-4">
            <h1 className="font-semibold text-xl uppercase">Your stats</h1>
            <div className="flex flex-col gap-0.5 justify-center h-full font-display tracking-[15%]">
                <div className="flex gap-0.5 h-full">
                    <div className="flex flex-col justify-center items-center rounded-t-[10px] p-4 bg-white/3 backdrop-blur-2xl gap-0.5 w-full">
                        <span className="font-medium text-4xl">{prop.firstBlockData.data}</span>
                        <span className="font-normal text-[15px] uppercase">{prop.firstBlockData.name}</span>
                    </div>
                    <div className="flex flex-col justify-center items-center rounded-t-[10px] p-4 bg-white/3 backdrop-blur-2xl gap-0.5 w-full">
                        <span className="font-medium text-4xl">{prop.secondBlockData.data}</span>
                        <span className="font-normal text-[15px] uppercase">{prop.secondBlockData.name}</span>       
                    </div>
                </div>
                <button className="flex justify-center items-center bg-white/3 backdrop-blur-2xl rounded-b-[10px] cursor-pointer">
                    <span className="text-[15px] font-normal uppercase text-neutral-500 hover:text-neutral-300 transition delay-125 w-full text-center">View stats</span>
                </button>
            </div>
        </div>
    );
}