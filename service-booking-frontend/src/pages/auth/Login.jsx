// // const Login = () => {
// //   return <h1>Login Page</h1>;
// // };

// // export default Login;


// import { useAuth } from '../../context/AuthContext';
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const { login } = useAuth();
//   const navigate = useNavigate();
  
// // const fakeLogin = () => {
// //     const user = { name: "Customer User", role: "provider" };
// //     login(user, "2|JZUxDaqZVFfSvdIu4Tv4BnmpeZiKztSHgfKOfmyT1214f32f");

// //     // 🔴 IMPORTANT: redirect based on role
// //     if (user.role === "customer") navigate("/customer");
// //     if (user.role === "provider") navigate("/provider");
// //     if (user.role === "admin") navigate("/admin");
// //   };

// const fakeLogin = () => {
//     const user = { name: "Customer Five", role: "customer" };
//     login(user, "BxMcDv5g283ZRAoeUbdIUGAVHAVVHvcvgPeh4ZE7c1f24cbf");

//     // 🔴 IMPORTANT: redirect based on role
//     if (user.role === "customer") navigate("/customer");
//     if (user.role === "provider") navigate("/provider");
//     if (user.role === "admin") navigate("/admin");
//   };

//   // const fakeLogin = () => {
//   //   const user = { name: "Admin User", role: "admin" };
//   //   login(user, "1|Uzj3pklqwIDTIxCuI1F31ji0X2j0Sw8CDVUuUNr68b12a87c");

//   //   // 🔴 IMPORTANT: redirect based on role
//   //   if (user.role === "customer") navigate("/customer");
//   //   if (user.role === "provider") navigate("/provider");
//   //   if (user.role === "admin") navigate("/admin");
//   // };

//   return (
//     <>
//       <h1>Login Page</h1>
//       <button onClick={fakeLogin}>Fake Login</button>
//     </>
//   );
// };

// export default Login;


import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Login</button>
    </form>
  );
};

export default Login;

