import deco from "../assets/Decoline.png";
function Feedback(){
  return(
     <section className="flex flex-col gap-8 justify-center items-center px-20 py-10 text-center">
       <img src={deco} alt="" className="w-[110px] object-contain" />
      
      <h1 className="text-3xl ">
        Why customers love <br /> <span className="font-bold">working with us</span>
      </h1>

      <p className="text-gray-600 max-w-xl">
        Without any doubt, I recommend Alcaline Solutions as one of the best
        design and digital marketing agencies. One of the best agencies I have
        come across so far. I wouldn’t hesitate to introduce their work to
        someone else.
      </p>
    </section>
  )
}
export default Feedback;