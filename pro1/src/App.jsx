import{Routes,Route,Link} from "react-router"
import NavBar from "./assets/NavBar"
import Login from "./assets/Login"
import Storolist from "./Storolist"

import Tutorials from "./assets/Tutorials"
import Old from "./assets/Old"
import New from "./assets/New"





function App(){
  return(
    <>
     
     <NavBar/>
    
      <Routes>
         <Route basename="/Re-tour-using-React/"/>

          <Route path="/Storolist" element={<Storolist/>}/>
          
          <Route path="/Tutorials" element={<Tutorials/>}/>
         
          <Route path="/Login" element={<Login/>}>
          
             <Route path="Old" element={<Old/>}/>
             <Route path="New" element={<New/>}/>
           
          </Route>
          
      
      </Routes>

      
        <div class="animated-box">
  <h2>Welcome to re:tour</h2>
  
</div>   

  
      <div className="search">
       <input type="text"  placeholder="location..." />
       <i class="bi bi-search"></i>
        <i class="fa-regular fa-circle-user"></i>
      
      </div>


      
    <h1 style={{textAlign:"center"}}>Welcome To..</h1><h1 style={{margin:"10px 800px", color:"red"}}>...Re:Tour</h1>
    <h3 style={{fontWeight:"bolder", margin:"0px 80px",}}>- "Life isn’t meant to be lived in one place—let us take you where the mountains whisper, the oceans sing, and memories are made in every moment."</h3>
    <br />
    
      <h3 style={{fontWeight:"bolder",margin:"0px 150px", color:"black",}}>"At Re:Tour, we don’t just plan trips—we craft unforgettable journeys that reconnect you with the world, one breathtaking destination at a time."</h3>
      <br />
      <br />
      <div className="marquee">
        <marquee behavior="half" direction="right"  >🎉 Book TODAY and get a FLAT 10% OFF! 🏷️💸
</marquee>
<marquee behavior="half" direction="left">✈️ Travel more, pay less! 🧳🌍</marquee>
      </div>
      
      <h1 class="fade-in">Re:Tour – Rediscover the World</h1>

   
    </>
  )
}
export default App;
