import { Link,Outlet } from "react-router";

function Login(){
    return (
       
   <>
  



        <div className="newlog" style={{textAlign:"center"}}>
            <h1>Login..</h1>
          
           
            <Link className="link" to={"Old"}>Login</Link>
           <Link className="link" to={"New"}>New Login</Link>
           <Outlet></Outlet>
          
           
        </div>
        </>
    )
    

}
export default Login;
