import Image from "next/image";

export default function HeroSection() {
    return(
        <div className="p-6 md:px-20 md:pt-10 text-center">
            <Image src="/rate-img.png" alt="Zest Hero Image" width={250} height={100} className="mx-auto " />
            <h1 className="text-center text-5xl md:text-8xl mt-5">The Future of AI <br/> Automation</h1>
            <p className="text-center text-sm md:text-lg  text-slate-400 mt-4" >Design intelligent agents that collaborate, automate <br/>
            tasks and scale your workflows. </p>
            <div className="rounded-xl border border-slate-300 w-full max-w-md mx-auto mt-8 text-left flex items-center justify-between p-1 ">
                <input
                placeholder="Enter your email"
                className=" p-2 md:py-2 p md:px-4 "
                />
                <button className="bg-[#0a0a0a] text-[#fafafa] p-2 md:py-2 p md:px-4 rounded-xl">Join Wishlist</button>
            </div>
            
                <h1 className="mt-6 text-slate-400 text-sm md:text-lg">Don't want to wait? Try the early <strong className="underline text-black">AI beta</strong> today</h1>
           <Image src="/hero-img.png" alt="Zest Beta Image" width={1250} height={100} className="mx-auto mt-6" />
        </div>
    )
}