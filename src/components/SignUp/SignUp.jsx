import { useContext } from "react";
import { BookContext } from "../ContextBook/ContextBook";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const SignUp = () => {
  const { createUser, signUpUser } = useContext(BookContext);
  const handleSubmitRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email, password);

    createUser(email, password)
      .then((result) => {
        console.log(result.user);
        toast('Registration Successfully');
        signUpUser()
      })
      .catch((error) => console.log(error.message));
  };
  return (
    <div>
      <div className="hero min-h-screen bg-base-200">
        <div className="hero-content flex-col">
          <div className="text-center">
            <h1 className="text-5xl font-bold">Register now!</h1>
          </div>
          <div className="card flex-shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
            <form onSubmit={handleSubmitRegister} className="card-body">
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
              </div>
              <div className="form-control text-center bg-green-500 hover:bg-green-200 rounded mt-6">
                <button className="py-2 font-bold">Register</button>
              </div>
              <p>
                Already have an account please{" "}
                <Link className="underline" to={"/sign-in"}>
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>
        <ToastContainer></ToastContainer>
      </div>
    </div>
  );
};

export default SignUp;
