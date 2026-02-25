

const Logout = () => {
  return (
    <div className='logout'>

        <form>
            <input type="text" placeholder='username'/>
            <input type="password" placeholder='password'/>
            <button className="loginbtn">Login</button>
            <button className="btn">Forget Password</button>
        </form>
        
    </div>
  )
}

export default Logout