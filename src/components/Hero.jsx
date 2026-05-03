import img from "./web-development 1.png";
function Hero(){
    return(
        <section className="flex flex-col md:flex-row items-center justify-between px-20 py-16">
            <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                    Great <span className="text-purple-500">product</span> is <br /> <span className="text-black">build by great</span> <span className="text-purple-500">teams</span>
                </h1>
                <p className="mt-4 text-gray-500 text-sm leading-relaxed">We help build and manage a team of world-class developers to <br /> bring your vision to life </p>
                <button className="bg-blue-500 px-6 py-3 hover:bg-blue-700 rounded-md shadow mt-6">lets get started</button>
            </div>

            <div className="mt-10 md:mt-0">
                <img src={img} alt="" className="w-[400px]"/>

            </div>

        </section>
    )
}
export default Hero;