import "bootstrap/dist/css/bootstrap.min.css"

function New (){
    return (
        <>
            <form action="">
                <table style={{border:"2px solid black", margin:"0px 500px"}}>
                    <tr >
                        <td style={{padding:"25px"}}>
                            <label htmlFor="">Enter your First Name:</label>
                            <input type="text" placeholder="Enter Fname"/>
                        </td>

                    </tr>
                    <tr>
                        <td style={{padding:"25px"}}>
                            <label htmlFor="">Enter Last Name:</label>
                            <input type="text" placeholder="Enter Lname"/>
                        </td>
                    </tr>
                    <tr >
                        <td style={{padding:"25px"}}>
                            <label htmlFor="">Enter Mobile Number:</label>
                            <input type="number" placeholder="Enter No." />
                        </td>
                    </tr>
                  <tr>
                    <td style={{padding:"40px"}}>
                        <label htmlFor="">Enter Email:</label>
                        <input type="email" name="" id="" placeholder="Enter Email" />
                    </td>
                  </tr>
                  <tr>
                    <td style={{padding:"35px"}}>
                        <label htmlFor="">Set Password</label>
                        <input type="Password" placeholder="Enter PassWord" />
                    </td>
                  </tr>
                  <tr>
                    <td style={{margin:"25px"}}>
                         <button type="button" class="btn btn-primary">Login</button>
                    <button type="button" class="btn btn-danger">Cancel</button>
                    </td>
                  </tr>
                </table>
            </form>

        </>
    )
}
export default New;
