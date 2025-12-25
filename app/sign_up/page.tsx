import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
    return (
        <div className="flex bg-cover bg-no-repeat bg-[url('/auth/bg.svg')] h-screen w-screen font-sans font-normal">
            <main className="flex justify-center content-around bg-white/70 h-screen backdrop-blur-2xl p-4 flex-col w-lg gap-8">
                <span className="font-medium text-4xl text-black">Sign up</span>
                <div className="flex flex-col">
                    <div className="flex flex-col gap-2 text-neutral-500 text-sm">
                        <span>Username</span>
                        <input type="text" className="p-3 rounded-[10px] border border-neutral-400 text-black" />
                        <span>E-mail address</span>
                        <input type="text" className="p-3 rounded-[10px] border border-neutral-400 text-black" />
                        <span>Password</span>
                        <input type="password" className="p-3 rounded-[10px] border border-neutral-400 text-black" />
                        <span>Repeat password</span>
                        <input type="password" className="p-3 rounded-[10px] border border-neutral-400 text-black" />
                    </div>
                </div>
                <button className="p-3 bg-red-500 rounded-[10px] w-full">
                    Sign up
                </button>
                <span className="text-neutral-500 text-sm">
                    Already have account?&nbsp;
                    <Link href="/sign_in" className="text-red-500 text-sm underline">Sign in</Link>
                </span>
            </main>
        </div>
    );
}