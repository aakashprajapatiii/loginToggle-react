import Login from "./components/Login"
import Logout from "./components/Logout"
import { useState } from "react"


const App = () => {

  const [islogin, setislogin] = useState(false)

  function login(){
    setislogin(true);
  }

  function logout(){
    setislogin(false);
  }

  return (
    <div className='app'>

      <h1>{islogin ? "Welcome Back 👋" : "👋 You are currently logged out"}</h1>
      
      <div className="renderContainer">
        {islogin ? <Login logoutHandler={logout} /> : <Logout loginHandler={login} /> }
      </div>

    </div>
  )
}

export default App