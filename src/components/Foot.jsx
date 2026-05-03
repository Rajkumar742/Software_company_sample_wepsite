import line from "../assets/lines.png"
function Foot(){
    return(
        <div className="w-[80%] ml-auto mr-auto mb-20 bg-white">
            <div className="bg-gray-200 flex justify-between px-40 py-19 rounded-2xl">
                <div className=" ">
                    <p className="text-2xl font-bold">Hire the best developers and </p>
                    <p className="text-2xl font-bold"> designers around!</p>
                </div>
                <div relative inline-block>
                    <button className="bg-gradient-to-r from-amber-400 to-orange-600 px-5 py-3 rounded">Hire Top Developers</button>
                </div>
            </div>

        </div>
    )
}
export default Foot;