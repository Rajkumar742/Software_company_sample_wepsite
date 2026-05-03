import declogo from "../assets/Decoline.png"
import photo1 from "../assets/image1.png"
import photo2 from "../assets/image2.png"
import photo3 from "../assets/image3.png"
function Casestudies(){
    return(
        <div className="bg-[#F5F5F5]">
            
            <img src={declogo} alt="" className="w-[120px]  relative left-[577px] mb-3 mt-4" />
                
            <h1 className="text-center text-4xl text-black pb-6">Our recent <br /><span className="font-bold">case studies</span></h1>
            <div className="flex justify-center items-center py-8 bg-[#F1F2FF]">
                <div>
                    <img src={photo1} alt="" className="w-[400px] h-[250px] object-cover " />

                </div>
                <div className="flex flex-col items-center px-12 mb-5  bg-[#F1F2FF]">
                    <h1 className="text-3xl py-4">website design for  SCFC Canada</h1>
                    <p className="text-justify">Lorem Ipsum is simply dummy  <br />text of the 
                        printing and typesetting industry. Lorem Ipsum <br /> has been the
                         industry's standard dummy text ever <br /> since the 1500s, when an unknown printer 
                        took a galley of type and  <br />scrambled it to make <br /> a type specimen book.
                         It has survived not only five centuries, <br />but also the leap into electronic typesetting,
                          remaining <br />essentially unchanged</p>


                </div>

                
            </div>

                 <div className="flex justify-center items-center py-8 bg-[#E7DAED] mt-5">
                <div>
                    <img src={photo2} alt="" className="w-[400px] h-[250px] object-cover " />

                </div>
                <div className="flex flex-col items-center px-12 mb-5 ">
                    <h1 className="text-3xl py-4">website design for  SCFC Canada</h1>
                    <p className="text-justify">Lorem Ipsum is simply dummy  <br />text of the 
                        printing and typesetting industry. Lorem Ipsum <br /> has been the
                         industry's standard dummy text ever <br /> since the 1500s, when an unknown printer 
                        took a galley of type and  <br />scrambled it to make <br /> a type specimen book.
                         It has survived not only five centuries, <br />but also the leap into electronic typesetting,
                          remaining <br />essentially unchanged</p>


                </div>

                
            </div>

                   <div className="flex justify-center items-center py-8 bg-[#FFF4F4] mt-5">
                <div>
                    <img src={photo3} alt="" className="w-[400px] h-[250px] object-cover " />

                </div>
                <div className="flex flex-col items-center px-12 mb-5 ">
                    <h1 className="text-3xl py-4">website design for  SCFC Canada</h1>
                    <p className="text-justify">Lorem Ipsum is simply dummy  <br />text of the 
                        printing and typesetting industry. Lorem Ipsum <br /> has been the
                         industry's standard dummy text ever <br /> since the 1500s, when an unknown printer 
                        took a galley of type and  <br />scrambled it to make <br /> a type specimen book.
                         It has survived not only five centuries, <br />but also the leap into electronic typesetting,
                          remaining <br />essentially unchanged</p>


                </div>

                
            </div>

          

           

        </div>
    )
}
export default Casestudies;