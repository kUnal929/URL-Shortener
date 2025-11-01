import { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";

function Auth({ setToken, setMessage, onAuthSuccess }) {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <>
      {showLogin ? (
        <Login
          setToken={setToken}
          setMessage={setMessage}
          onAuthSuccess={onAuthSuccess}
          onSwitchToSignup={() => setShowLogin(false)}
        />
      ) : (
        <Signup
          setToken={setToken}
          setMessage={setMessage}
          onAuthSuccess={onAuthSuccess}
          onSwitchToLogin={() => setShowLogin(true)}
        />
      )}
    </>
  );
}

export default Auth;
