import react,{useState} from 'react';
function App(){
    const[email,setEmail]= useState("");
    const[password,setPassword]= useState("");
    const Login =()=>{
        
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(email === "" || password === ""){
            alert("Please Enter Email and Password")
        }
        else if(!emailPattern.test(email)){
           alert("Invalid Email")
        }
        else if(email === "krishnakumar21818@gmail.com" || password === "krishnakumar123"){
            alert('User Loign SucessFully')
            
        }
        else{
             alert("Invalid Details");
        }

    }
    return(
        <div>
        <input type="email" placeholder="Enter Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <br /><br />
        <input type="password" placeholder="Enter Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
         <br /><br />
        <button onClick={Login}>Login</ button>
        </div>

    )
}
export default App