

const Logout = () => {


  function submitHandler(dets){
    dets.preventDefault();
  }


  return (
    <div className='logout'>

        <form onClick={(dets) => { submitHandler(dets) }}>
            <input type="text" placeholder='username'/>
            <input type="password" placeholder='password'/>
            <button className="loginbtn">Login</button>
            <button className="btn">Forget Password</button>
        </form>
        
    </div>
  )
}

export default Logout