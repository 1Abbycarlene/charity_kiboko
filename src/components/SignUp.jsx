import { useState } from "react"
import { Link } from "react-router-dom"


const SignUp = () => {
    const [username,setUsername] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [pnone,setPhone] = useState("")
    const [loading,setLoading] = useState("")
    return(
        <div className="row justify-content-center md-4">
            <div className="col-md-6 card shadow">
                <h2>Sign Up</h2>
                <form action="">
                    <input type="text" placeholder="Username" className="form-control" required /><br />
                    <input type="email" placeholder="Email" className="form-control" required/><br />
                    <input type="password" placeholder="Password" className="form-control" required/><br />
                    <input type="text" placeholder="Phone Number" className="form-control" required /><br />
                    <button type="submit" className="btn btn-success text-light w-100">Sign Up</button>
                </form>
                <p className="text-center"><i>Aready Have an Account ?<br /> <Link to="SignIn">Sign In</Link></i></p>
            </div>
        </div>
    )
}
export default SignUp 