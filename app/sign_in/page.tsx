import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
    return (
        <div className="flex bg-cover bg-no-repeat bg-[url('/auth/bg.svg')] h-screen w-screen font-sans font-normal">
            <main className="flex justify-center content-around bg-white/70 h-screen backdrop-blur-2xl p-4 flex-col w-lg gap-8">
                <span className="font-medium text-4xl text-black">Sign in</span>
                <div className="flex flex-col">
                    <div className="flex flex-col gap-2 text-sm text-neutral-500">
                        <span>Username</span>
                        <input type="text" className="p-3 rounded-[10px] border border-neutral-400 text-black" />
                        <div className="flex justify-between">
                            <span>Password</span>
                            <button className="flex items-center cursor-pointer">
                                <Image 
                                    src="/auth/hide.svg"
                                    alt="hide"
                                    width={24}
                                    height={24}
                                />
                                <span>Hide</span>
                            </button>
                        </div>
                        <input type="password" className="p-3 rounded-[10px] border border-neutral-400 text-black" />
                        <div className="flex gap-4">
                            <a href="#" className="flex justify-center w-full rounded-[10px] bg-[#0866FF] p-1">
                                <Image 
                                    src="/auth/facebook.svg"
                                    alt="facebook"
                                    width={30}
                                    height={30}
                                />
                            </a>
                            <a href="#" className="flex justify-center w-full rounded-[10px] bg-white p-1">
                                <Image 
                                    src="/auth/google.svg"
                                    alt="google"
                                    width={30}
                                    height={30}
                                />
                            </a>
                            <a href="#" className="flex justify-center w-full rounded-[10px] bg-black p-1">
                                <Image 
                                    src="/auth/apple.svg"
                                    alt="apple"
                                    width={30}
                                    height={30}
                                />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="flex gap-1 items-center text-neutral-500 text-sm">
                    <input type="checkbox" className="size-4 accent-red-500"/>
                    <span>Stay signed in</span>
                </div>
                <button className="p-3 bg-red-500 rounded-[10px] w-full">
                    Sign in
                </button>
                <div className="flex flex-col text-neutral-500 text-sm">
                    <span>
                        Don’t have an account?&nbsp;
                        <Link href="/sign_up" className="text-red-500 underline">Sign up</Link>
                    </span>
                    <span>
                        You can’t sign in?&nbsp;
                        <a href="#" className="text-red-500 text-sm underline">Reset your password</a>
                    </span>
                </div>
            </main>
        </div>
    );
}