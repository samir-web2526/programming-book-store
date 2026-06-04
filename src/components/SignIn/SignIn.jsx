import { useContext, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BookContext } from "../ContextBook/ContextBook";
import { GoogleAuthProvider, sendPasswordResetEmail, signInWithPopup } from "firebase/auth";
import auth from "../../../firebase.config";

const SignIn = () => {
  const { signInUser } = useContext(BookContext);
  const location = useLocation();
  const navigate = useNavigate();

  const emailRef = useRef(null)

  const provider = new GoogleAuthProvider();

  const handleGoogle =()=>{

    signInWithPopup(auth,provider)
    .then(result=>{
      console.log(result)
    })
    .catch(error=>{
      console.log(error.message)
    })
  }


  const handlePassword=()=>{

    const email = emailRef.current.value;
    if(!email){
      console.log(email);
      return;
    }
    sendPasswordResetEmail(auth,email)
    .then(()=>{
      alert('Plz Check Your Email');
    })
    .catch(error=>{
      console.log(error)
    })
  }

  const handleSubmitLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email, password);

    signInUser(email, password)
      .then((result) => {
        console.log(result.user);
        alert('User login Successfull');
        navigate(location?.state ? location.state : "/");
      })
      .catch(error=>{
        alert(error.message);
      })
     
};
  return (
    <div>
      <div className="hero min-h-screen bg-base-200">
        <div className="hero-content flex-col">
          <div className="text-center">
            <h1 className="text-5xl font-bold mx-8">Login now!</h1>
          </div>
          <div className="card flex-shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
            <form onSubmit={handleSubmitLogin} className="card-body">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Name</span>
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="name"
                  className="input input-bordered"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input
                  type="email"
                  name="email"
                  ref={emailRef}
                  placeholder="email"
                  className="input input-bordered"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="password"
                  className="input input-bordered"
                  required
                />
                <label htmlFor="">
                  <a onClick={handlePassword} className="underline pt-6">Forgot password?</a>
                </label>
              </div>
              <div className="form-control text-center bg-green-500 hover:bg-green-200 rounded mt-6">
                <button className="py-2 font-bold">Login</button>
              </div>
              <div className="text-center border-blue-400">
                <button className="btn" onClick={handleGoogle}>With Google</button>
              </div>
              <p>
                New here? please{" "}
                <Link className="underline" to={"/sign-up"}>
                  Register
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
