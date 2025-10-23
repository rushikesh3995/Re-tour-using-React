import { Link, Outlet } from "react-router";
import './rushi.css'
function NavBar(){
    return (
        <> 
        <div className="header">
        <div>
            <Link className="logo">Re:Tour</Link>
            
     
  
</div>  
            <div>
                <ul>
                    
                    <li><Link to={"/Storolist"}>Storolist</Link></li>
                   
                    <li><Link to={"/Tutorials"}>Tutorials</Link></li>
                    <li><Link to={"/Login"}>Login</Link></li>
                   
                </ul>
            </div>

        </div>
        <Outlet></Outlet>

        </>
    )
}
export default NavBar;
