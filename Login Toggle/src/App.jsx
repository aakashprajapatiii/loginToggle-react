import Login from "./components/Login"
import Logout from "./components/Logout"


const App = () => {

  let islogin = false;

  return (
    <div className='app'>

      <h1>{islogin ? "👋 You are currently logged out" : "Welcome Back 👋"}</h1>
      
      {/* <Logout/> */}
      <Login/>

    </div>
  )
}

export default App