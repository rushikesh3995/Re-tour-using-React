import { Outlet } from "react-router";

function Old(){
    return<div>
        <>
      <form action="">
        <table style={{border:"2px solid black",margin:"50px 500px",}}>
            <tr>
                Sign In.. 
            </tr>
            <tr>
                <td style={{padding:"50px"}}>
                    <label htmlFor="">Enter Your Name:</label>
                    <input type="text" placeholder="Enter FName" />
                </td>
                
                
            </tr>
            <tr >
                <td style={{padding:"50px"}}>
                    <label htmlFor="">Enter Password:</label>
                    <input type="Password" placeholder="Enter Password"/>
                </td>
            </tr>
            <tr>
                <td>
                    <button type="button" class="btn btn-primary">Login</button>
                    <button type="button" class="btn btn-danger">Cancel</button>
                </td>
              
            </tr>

          
        </table>
      </form>
       
        </>
 </div>
}
<Outlet></Outlet>
export default Old;
