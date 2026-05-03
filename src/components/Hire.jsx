import google from "../assets/google.png"
function Hire(){
    return(
        <div  className="w-[80%] ml-auto mr-auto mb-20 bg-white flex justify-between py-15">
            <div className="pl-10"> 
                <p className="mb-10 ">Lorem Ipsum is simply dummy text of the <br />
                printing and typesetting industry. </p>

                <img src={google} alt="" />
            </div>
            <div>
                <p className="font-bold mb-3">Links</p>
                <p>About us</p>
                <p>Case studies</p>
                <p>services</p>
                <p>How it works</p>
                <p>Blog</p>
                <p>Carears</p>
                <p>Areas was serve</p>
            </div>

            <div className="pr-14">
                <p className="font-bold mb-3">Contact us</p>
                <p className="mb-10 ">Lorem Ipsum is simply dummy text of the <br />
                printing and typesetting industry. </p>
                <p>Ph: +919944xxxxxx</p>
                <p>Email: developer@gmail.com</p>

                <div>
                    
                </div>
            </div>

        </div>
    )
}
export default Hire;