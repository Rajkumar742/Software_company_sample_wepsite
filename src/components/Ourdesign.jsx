import deco from "../assets/Decoline.png"
import Rocket from "../assets/Rocket.png"
import Code from "../assets/Code.png"
import heart from "../assets/heart.png"
import sheild from "../assets/sheild.png"
import tick from "../assets/tick.png"
import lock from "../assets/lock.png"

function Ourdesign(){
    return(
        <div className="bg-gray-200">
           <img src={deco} alt=""  className="w-[120px] mt-10 ml-auto mr-auto pt-12"/>
           <h1 className="text-center mt-7 text-xl mb-7" >Our Design and <br /><span className="font-bold">Development Approach</span></h1>
          
          <div className="flex flex-wrap justify-between px-12 ">
            <div className="flex border shadow-2xl rounded justify ml-4 px-2 py-6 mb-7 ">
                <img src={Rocket} alt="" className="w-[40px] h-[40px] ml-5 mt-1 "/>
                <p><span className="font-bold">Ux driven Engineering</span><br/>
                Unlike other companies, we are a UX first development company.  <br />Projects are driven by designers and <br />they make sure design and experiences translate to code.
                </p>
                

            </div>
            <div className="flex border shadow-2xl rounded justify ml-4 px-2 py-6 mb-7 ">
                <img src={Code} alt="" className="w-[40px] h-[40px] pr-1"/>
                <p><span className="font-bold">Ux driven Engineering</span><br/>
                There are many variations of passages of Lorem Ipsum available, but <br /> the majority have suffered alteration <br />in some form, by injected
                 humour, or <br /> randomised words which don't look even slightly believable.
                </p>
                

            </div>
             <div className="flex border shadow-2xl rounded justify ml-4 px-2 py-6 mb-7 ">
                <img src={heart} alt="" className="w-[40px] h-[40px] ml-5 mt-1 "/>
                <p><span className="font-bold">Ux driven Engineering</span><br/>
                There are many variations of passages of Lorem Ipsum available, but <br /> the majority have suffered alteration <br />in some form, by injected
                 humour, or <br /> randomised words which don't look even slightly believable.
                </p>
                

            </div>
            <div className="flex border shadow-2xl rounded justify ml-4 px-2 py-6 mb-7 ">
                <img src={sheild} alt="" className="w-[40px] h-[40px] ml-5 mt-1 "/>
                <p><span className="font-bold">Ux driven Engineering</span><br/>
                There are many variations of passages of Lorem Ipsum available, but <br /> the majority have suffered alteration <br />in some form, by injected
                 humour, or <br /> randomised words which don't look even slightly believable.
                </p>
                

            </div>
             <div className="flex border shadow-2xl rounded justify ml-4 px-2 py-6 mb-7 ">
                <img src={tick} alt="" className="w-[40px] h-[40px] ml-5 mt-1 "/>
                <p><span className="font-bold">Ux driven Engineering</span><br/>
                There are many variations of passages of Lorem Ipsum available, but <br /> the majority have suffered alteration <br />in some form, by injected
                 humour, or <br /> randomised words which don't look even slightly believable.
                </p>
                

            </div>
            <div className="flex border shadow-2xl rounded justify ml-4 px-2 py-6 mb-7 ">
                <img src={lock} alt="" className="w-[40px] h-[40px] ml-5 mt-1 "/>
                <p><span className="font-bold">Ux driven Engineering</span><br/>
                There are many variations of passages of Lorem Ipsum available, but <br /> the majority have suffered alteration <br />in some form, by injected
                 humour, or <br /> randomised words which don't look even slightly believable.
                </p>
                

            </div>
          </div>
        </div>
    )
}
export default Ourdesign;