import { ArrowRight } from "lucide-react";
import myImage1 from "../assets/logo1.png";
import myImage2 from "../assets/logo2.png";
import myImage3 from "../assets/logo3.png";
import myImage4 from "../assets/logo4.png";
import myImage5 from "../assets/logo5.png";
import myImage6 from "../assets/logo6.png";
import deco from "../assets/Decoline.png"
function Aboutus(){
    return(
        <section className="bg-white">
            <div className="flex flex items-center justify-between px-15 py-16">

            
            <div className="">
                <img src={deco} alt="" className="w-[70px] object-contain relative left-[20px] mb-3" />
                <h1 className="text-3xl mb-13">Leading company Trust Us <br /><span>To Develop Software</span></h1>
                <p>We add development capacity to tech teams.our value isn't <br />
                limited to building teams but its equaily to distrubuted across the <br /> project lifecycle.</p>
                <a href="" className="flex items-center gap-2 ">see more Information <ArrowRight size={18} className="text-blue-500 mt-1.5"/> </a>

            </div >
            <div >
            <iframe className="rounded-xl" width="460" height="250" src="https://www.youtube.com/embed/2yL0LhyxOGk?si=WEskPFhRiXN5CO6b" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
              
            </div>
            </div>
            <div className="ml-10">
                 <img src={deco} alt="" className="w-[70px] object-contain relative left-[40px] mb-3" />
                <h1 className="text-3xl ml-5">Meet the people <br /> we are looking with</h1>
            </div>
            <div className="flex gap-3 mt-6 justify-center gap-6 bg-[#F7F7FA]">

            <img src={myImage1} alt="" className="w-[150px] object-contain" />
            <img src={myImage2} alt="" className="w-[150px] object-contain" />
            <img src={myImage3} alt="" className="w-[150px] object-contain" />
            <img src={myImage4} alt="" className="w-[150px] object-contain"/>
            <img src={myImage5} alt="" className="w-[150px] object-contain"/>
            <img src={myImage6} alt="" className="w-[150px] object-contain" />
            </div>

        </section>
    )
}
export default Aboutus;