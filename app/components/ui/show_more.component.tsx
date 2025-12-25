import Image from "next/image";

export default function ShowMore() {
    return (
        <div className="flex flex-col gap-0.5 justify-center items-center">
            <span className="font-sans font-light text-[12px] uppercase text-neutral-500">show more</span>
            <Image 
                src="/show-more.svg"
                alt="show-more"
                width={20}
                height={20}
            />
        </div>
    );
}