import { Link } from "react-router";


function User(){
    
     const userList=[
        {id:1,Name:"rushi"},
         {id:2,Name:"shubham"},
          {id:3,Name:"tushar"},
           {id:4,Name:"gb"},
        
     ];
    return(
        <>
        <div>
            <h2>list of user</h2>
           
            <ul>
                {userList.map((user)=>(
                    <li key={user.id}>
                        <Link to={`/Users/${user.id}`}>{user.Name}</Link>
                    </li>
                    
                ))}
            </ul>
         </div>
        </>
    );
}
export default User;