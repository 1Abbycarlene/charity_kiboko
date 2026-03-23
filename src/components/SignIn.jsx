import { Link } from "react-router-dom"


const SignIn = () => {
    
        return(
            <div className="row justify-content-center mt-4">
                <div className="col-md-6 card shadow">
                    <form action="">
                        <input type="text" placeholder="Username" className="form-control" required/><br />
                        <input type="password" placeholder="Password" className="form-control" required /><br />
                        <button type="submit" className="btn btn-success text-light w-100">Sign In</button>
                    </form>
                    <p><i>Don't Have an Account ?<br /><Link to="/SignUp"> Sign Up</Link></i></p>
                </div>
            </div>
        )
}
export default SignIn 