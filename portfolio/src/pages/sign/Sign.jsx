import "../sign/sign.css";

function Sign() {
  return (
    
      <div className="signin-big-container">

      <div className="signin-container">
        <form className="signin-form" action="#">
            <div className="sign-circle">S</div>
          <h2>Sign In</h2>

          <div className="input-group">
            <label htmlFor="username">Username or Email</label>
            <input type="text" id="username" name="username" required />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required />
          </div>
          <button type="submit">Log In</button>
          <p className="signup-link">
            Don't have an account? <a href="#">Sign Up</a>
          </p>
        </form>
      </div>
      </div>

  );
}

export { Sign };