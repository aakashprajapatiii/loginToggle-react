

const Login = (props) => {
  return (
    <div className="login">

        <h4>You are successfully logged in.</h4>
        <button onClick={props.logoutHandler} className="logoutbtn">Logout</button>

    </div>
  )
}

export default Login