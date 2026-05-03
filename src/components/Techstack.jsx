import deco from "../assets/Decoline.png"
import node from "../assets/node.png"
import mysql from "../assets/mysql.png"
import netcore from"../assets/NetCore.png"
import php from"../assets/PHP.png"
import python from"../assets/python.png"
import mongodb from"../assets/mongodb.png"
import java from"../assets/Java.png"
import Ruby from"../assets/Ruby.png"
import group from"../assets/Group.png"


function Techstack(){
    return(
        <div>
            <img src={deco} alt="" className="w-[140px] ml-auto mr-auto mt-5 mb-5" />
            <p className="text-3xl text-center mb-3">Our</p>
            <p className="font-bold text-3xl text-center mb-10">Tech Stack</p>
            <div className="flex gap-20 justify-center mt-4 mb-20">
                <li className="list-none hover:text-purple-500 hover:cursor-default">Backend</li>
                <li className="list-none  hover:text-purple-500 hover:cursor-default ">Frontend</li>
                <li className="list-none  hover:text-purple-500 hover:cursor-default ">Databases</li>
                <li className="list-none  hover:text-purple-500 hover:cursor-default ">CMS</li>
                <li className="list-none  hover:text-purple-500 hover:cursor-default ">CloudTesting</li>
                <li className="list-none  hover:text-purple-500 hover:cursor-default ">DevOps</li>
               
            </div>
            <div className="flex flex-wrap justify-center items-center px-22 gap-7">
                <img src={node} alt="" />
                <img src={mysql} alt="" />
                <img src={netcore} alt="" />
                <img src={php} alt="" />
                <img src={python} alt="" />
                <img src={Ruby} alt="" />
                <img src={mongodb} alt="" />
                <img src={java} alt="" />
                <img src={group} alt="" />


            </div>
        </div>
    )
}
export default Techstack;