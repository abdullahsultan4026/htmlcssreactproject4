export default function Header() {
  return (
    <div id="main">
      <div id="para1">
        <h1 id="para2">Login Form</h1>
      </div>

      <br />
      <br />
      <br />
      <br />
      <br />

      <input type="text" placeholder="Email Address" id="para3" />

      <br />
      <br />

      <input type="password" placeholder="Password" id="para4" />

      <br />

      <p id="para5">Forget Password</p>

      <br />

      <button>Login</button>

      <br />
      <br />

      <p>
        Not a member? <span id="para6">Sign up now</span>
      </p>
    </div>
  );
}