type props = {
    hours: number,
    isMostPlayed?: boolean,
    children: React.ReactNode
}

export default function Header(prop: props) {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex gap-2">
                <span className={`${prop.isMostPlayed || prop.isMostPlayed != null ? "block" : "hidden"} p-1 pl-6 pr-6 max-w-max rounded-full border-[0.75px] border-white font-light text-[15px] uppercase`}>Most played</span>
                <span className="p-1 pl-6 pr-6 max-w-max rounded-full border-[0.75px] border-white font-light text-[15px]">{prop.hours} H</span>
            </div>
            {prop.children}
        </div>
    );
}