type props = {
    name: string,
    children: React.ReactNode
}

export default function Charapter(prop: props) {
    return (
        <div className="flex flex-col gap-0.5 justify-center h-full font-display">
            <div className="flex justify-center items-center rounded-t-[10px] w-full h-full max-w-40">
                {prop.children}
            </div>
            <div className="flex justify-center items-center bg-white/3 backdrop-blur-2xl rounded-b-[10px]">
                <span className="text-[15px] font-normal uppercase text-neutral-500">{prop.name}</span>
            </div>
        </div>
    );
}