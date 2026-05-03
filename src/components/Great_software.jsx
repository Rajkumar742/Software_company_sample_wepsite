import deco from "../assets/Decoline.png"
import rect1 from "../assets/Rectangle1.png"
import rect2 from "../assets/Rectangle2.png"
import rect3 from "../assets/Rectangle3.png"
import ceo1 from "../assets/ceo1.png"
import ceo2 from "../assets/ceo2.png"
import ceo3 from "../assets/ceo3.png"

function Great_software(){
    return(
        <div className="px-7">
            <img src={deco} alt=""  className="w-[120px] ml-auto mr-auto mb-6 mt-9"/>
            <h1 className="text-3xl text-center">Way of building <br /><span className="font-bold">Great software</span></h1>
            {/* first content */}
            <div className="flex px-9 mt-24 justify-between ml-5 mr-5 mb-3 ">
                <div>
                    <h1 className="font-bold mb-8 text-2xl">Build The Right Team To Scale</h1>
                    <p className="mb-8">Lorem Ipsum is simply dummy text of the printing and typesetting industry. <br /> 
                        Lorem Ipsum has been the industry's standard dummy
                         text ever since the 1500s, <br /> when an unknown printer took a galley of type and 
                         scrambled it to make a type specimen book</p>
                    <p className="mb-3">It is a long established fact that a reader will be distracted by <br /> the readable content</p>

                    <p className="mb-4 text-pink-600">"There are many variations of passages of Lorem Ipsum available, but <br /> the majority have suffered 
                    alteration in some form,
                     by injected <br /> humour, or randomised words which don't look even slightly believable"</p>

                     <div className="flex items-center  gap-4">
                        <img src={ceo1} alt=""  className=""/>
                        <p><span className="font-bold">jeeva markram</span> <br />CEO</p>

                     </div>


                </div>
                <div>
                    <img src={rect1} alt="" className="w-[400px] h-[320px] rounded-2xl object-cover" />
                </div>

            </div>
             {/* second content */}

            <div className="flex px-9 mt-24 justify-between ml-5 mr-5 mb-4">

                <div>
                    <img src={rect2} alt="" className="w-[400px] h-[320px] rounded-2xl object-cover" />
                </div>
                <div>
                    <h1 className="font-bold mb-8 text-2xl">Build The Right Team To Scale</h1>
                    <p className="mb-8">Lorem Ipsum is simply dummy text of the printing and typesetting industry. <br /> 
                        Lorem Ipsum has been the industry's standard dummy
                         text ever since the 1500s, <br /> when an unknown printer took a galley of type and 
                         scrambled it to make a type specimen book</p>
                    <p className="mb-3">It is a long established fact that a reader will be distracted by <br /> the readable content</p>

                    <p className="mb-4 text-pink-600">"There are many variations of passages of Lorem Ipsum available, but <br /> the majority have suffered 
                    alteration in some form,
                     by injected <br /> humour, or randomised words which don't look even slightly believable"</p>

                     <div className="flex items-center  gap-4">
                        <img src={ceo2} alt=""  className=""/>
                        <p><span className="font-bold">jeeva markram</span> <br />CEO</p>

                     </div>


                </div>
                

            </div>
             {/* third content */}

               <div className="flex px-9 mt-24 justify-between ml-5 mr-5 mb-3 ">
                <div>
                    <h1 className="font-bold mb-8 text-2xl">Build The Right Team To Scale</h1>
                    <p className="mb-8">Lorem Ipsum is simply dummy text of the printing and typesetting industry. <br /> 
                        Lorem Ipsum has been the industry's standard dummy
                         text ever since the 1500s, <br /> when an unknown printer took a galley of type and 
                         scrambled it to make a type specimen book</p>
                    <p className="mb-3">It is a long established fact that a reader will be distracted by <br /> the readable content</p>

                    <p className="mb-4 text-pink-600">"There are many variations of passages of Lorem Ipsum available, but <br /> the majority have suffered 
                    alteration in some form,
                     by injected <br /> humour, or randomised words which don't look even slightly believable"</p>

                     <div className="flex items-center  gap-4">
                        <img src={ceo3} alt=""  className=""/>
                        <p><span className="font-bold">jeeva markram</span> <br />CEO</p>

                     </div>


                </div>
                <div>
                    <img src={rect3} alt="" className="w-[400px] h-[320px] rounded-2xl object-cover" />
                </div>

            </div>

        </div>
    )
}
export default Great_software;