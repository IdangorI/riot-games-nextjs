type props = {
    percentage: number,
    type: string,
    color?: string,
    reverse?: boolean,
    align: string,
    className?: string,
    children?: React.ReactNode
}

export default function Stats(prop: props) {
    let color = prop.color == null ? "#818CF8" : prop.color;
    const align: Record<string, string> = {
        start: "items-start",
        center: "items-center"
    }

    return (
        <div className={`flex ${align[prop.align]} gap-0.5 
        ${prop.reverse || prop.reverse != null ? "flex-col-reverse" : "flex-col"}`}>
            <div className={`relative ${prop.className}`}>
                <div style={prop.type == "gorizontal" ? {
                    width: `${prop.percentage}%`,
                    height: 100,
                    backgroundColor: `${color}`,
                    borderRadius: "1px"
            } : {
                    height: `${prop.percentage}%`,
                    width: 100,
                    backgroundColor: `${color}`,
                    borderRadius: "5px"
                }
            } className="flex min-h-0 max-h-full min-w-0 max-w-full absolute left-0 right-0 bottom-0"/>
            </div>
            {prop.children}
        </div>
    );
}