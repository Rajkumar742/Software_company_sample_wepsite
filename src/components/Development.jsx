import deco from "../assets/Decoline.png"
function Development(){
    return(
        <div className="py-20">
            <img src={deco} alt="" className="w-[140px] ml-auto mr-auto mt-5 mb-5" />
            <p className="text-4xl text-center mb-3">How development </p>
            <p className="text-4xl font-bold text-center mb-20">through Alcaline works</p>
            <div className="flex justify-between px-15 flex-wrap gap-15">
                  {/* #1 */}
                <div className="border shadow-2xl px-10 py-7">
                    <p><span className="bg-gradient-to-r from-[#F76680] to-[#57007B] bg-clip-text text-transparent mr-4">#1 </span> <span className="font-bold mb-6">Assemble the right team</span></p>
                    <p>We handle all aspects of vetting and <br />choosing the right team that you <br />
                    don't have the time, expertise, or <br /> desire to do .</p>
                </div>
                  {/* #2 */}
                   <div className="border shadow-2xl px-10 py-7">
                    <p><span className="bg-gradient-to-r from-[#F76680] to-[#57007B] bg-clip-text text-transparent mr-4">#2 </span> <span className="font-bold mb-6">Tech architecture</span></p>
                    <p>We handle all aspects of vetting and <br />choosing the right team that you <br />
                    don't have the time, expertise, or <br /> desire to do .</p>
                </div>
                  {/* #3 */}
                   <div className="border shadow-2xl px-10 py-7">
                    <p><span className="bg-gradient-to-r from-[#F76680] to-[#57007B] bg-clip-text text-transparent mr-4">#3 </span> <span className="font-bold mb-6">Code reviews</span></p>
                    <p>We handle all aspects of vetting and <br />choosing the right team that you <br />
                    don't have the time, expertise, or <br /> desire to do .</p>
                </div>
                  {/* #4 */}
                   <div className="border shadow-2xl px-10 py-7">
                    <p><span className="bg-gradient-to-r from-[#F76680] to-[#57007B] bg-clip-text text-transparent mr-4">#4 </span> <span className="font-bold mb-6">Sprint planning</span></p>
                    <p>We handle all aspects of vetting and <br />choosing the right team that you <br />
                    don't have the time, expertise, or <br /> desire to do .</p>
                </div>

                 {/* #5 */}
                   <div className="border shadow-2xl px-10 py-7">
                    <p><span className="bg-gradient-to-r from-[#F76680] to-[#57007B] bg-clip-text text-transparent mr-4">#5 </span> <span className="font-bold mb-6">Standups & weekly demos</span></p>
                    <p>We handle all aspects of vetting and <br />choosing the right team that you <br />
                    don't have the time, expertise, or <br /> desire to do .</p>
                </div>

                 {/* #6 */}
                   <div className="border shadow-2xl px-10 py-7">
                    <p><span className="bg-gradient-to-r from-[#F76680] to-[#57007B] bg-clip-text text-transparent mr-4">#6 </span> <span className="font-bold mb-6">Iterative delivery</span></p>
                    <p>We handle all aspects of vetting and <br />choosing the right team that you <br />
                    don't have the time, expertise, or <br /> desire to do .</p>
                </div>


            </div>
        </div>
    )
}
export default Development;