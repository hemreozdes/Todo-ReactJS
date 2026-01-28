import React from "react";
import {Button} from "@mui/material";
import man from "../images/man.png";
import task from "../images/task.png";
import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router-dom";

function Home() {

    const { loginWithRedirect, isAuthenticated } = useAuth0();

  return (
    <div style={{position:"fixed",left:"30%",top:"25%",right:"30%",textAlign:"center"}}>
      <img style={{width:"200px", height:"300px"}} src={man}></img>
      {
      isAuthenticated ? <Link to="/todo" style={{textDecoration:"none",color:"white",backgroundColor:"#45ACFC",borderRadius:"5px",padding:"7px"}}>Start free</Link> :
      <Button onClick={() => loginWithRedirect({ authorizationParams: { prompt: 'login' }})} size="medium" variant="contained" style={{right:"10px",borderRadius:"5px",padding:"7px"}}>Signup</Button>
      }
      <img style={{width:"200px", height:"300px"}} src={task}></img>
      <h2 style={{color:"grey", marginLeft:"20px"}}>Let's organize your day and lifestyle</h2>
    </div>
  );
}
export default Home;