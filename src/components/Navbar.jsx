function Navbar({services,about,studies,ourdesign,hire}) {
  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-white shadow-sm fixed w-full z-50 top-0 ">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500
rounded-full"></div>
        <h1 className="font-semibold text-gray-700">developer</h1>
      </div>
     

      {/* Menu */}
      <ul className="text-sm text-gray-600 md:flex gap-9 ">
        <li className="hover:text-purple-500 hover:cursor-pointer text-gray-700" onClick={()=>about.current.scrollIntoView({behavior:"smooth"})}>About Us</li>
        <li className="hover:text-purple-500 hover:cursor-pointer" onClick={()=>services.current.scrollIntoView({behavior:"smooth"})}>Services</li>
        <li className="hover:text-purple-500 hover:cursor-pointer" onClick={()=>studies.current.scrollIntoView({behavior:"smooth"})} >Case Studies</li>
        <li className="hover:text-purple-500 hover:cursor-pointer" onClick={()=>ourdesign.current.scrollIntoView({behavior:"smooth"})} >our designs </li>
        <li className="hover:text-purple-500 hover:cursor-pointer" onClick={()=>hire.current.scrollIntoView({behavior:"smooth"})} >Hire</li> 
       
      </ul>
      

      {/* Button */}
      <button className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-5 py-2 text-sm rounded-md hover:cursor-pointer">Contact us</button>
     
    </nav>
  );
}

export default Navbar;