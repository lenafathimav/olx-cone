import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Login.css'


const getFirebaseError = (code) => {
  switch (code) {
    case 'auth/user-not-found': return 'No account found with this email.';
    case 'auth/wrong-password': return 'Incorrect password.';
    case 'auth/invalid-credential': return 'Invalid email or password.';
    case 'auth/email-already-in-use': return 'Email already registered. Try logging in.';
    case 'auth/invalid-email': return 'Invalid email address.';
    case 'auth/weak-password': return 'Password must be at least 6 characters.';
    case 'auth/too-many-requests': return 'Too many attempts. Try again later.';
    case 'auth/popup-closed-by-user': return 'Google sign-in was cancelled.';
    case 'auth/network-request-failed': return 'Network error. Check your connection.';
    default: return 'Something went wrong. Please try again.';
  }
};


const Login = () => {

   const { loginWithEmail, registerWithEmail, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError('Enter a valid email address');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    try {
      setLoading(true);
      isRegister ? await registerWithEmail(email, password) : await loginWithEmail(email, password);
      navigate('/');
    } catch (err) {
      setError(getFirebaseError(err.code));
    } finally {
      setLoading(false);
    }
  };
    const handleGoogle = async () => {
    setError('');
    try {
      setLoading(true);
      await loginWithGoogle();
      navigate('/');
    } catch (err) {
      setError(getFirebaseError(err.code));
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className='login-page'>

      <div className="login-card">

        <div className="login-logo">
          <img src="/olx_logo_2025.svg" alt="" height="40" />

        </div>
            <h2 className="login-title">Help us become one of the safest places<br />to buy and sell</h2>

            <form className='login-form'>
                <label className="login-label">Mobile phone number</label>

                <div className="login-phone-input">
                  <div className="phone-flag">
                     <img src="https://flagcdn.com/w40/in.png" alt="IN" width="24" />
                      <span>+91</span>
                  </div>
                <input
                type="tel"
                maxLength={10}
                placeholder="Enter mobile number"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setError(''); }}
              />

                </div>
               
          <label className="login-label">Email address</label>
            <input
              className="login-input"
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
            />

          
            <label className="login-label">Password</label>
            <input
              className="login-input"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
            />
            
            {error && <p className="login-error">{error}</p>}

         
            <p className="login-terms">
              By continuing, you agree to our <a href="/">Terms of Use</a> and <a href="/">Privacy Policy</a>.
            </p>


             <button type="submit" className="login-btn" disabled={loading}>
              {loading ? 'Please wait...' : isRegister ? 'Register' : 'Login'}
            </button>

            <button type="button" className="login-toggle"
              onClick={() => { setIsRegister(!isRegister); setError(''); }}>
              {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
            </button>

            </form>

          <div className="login-divider"><span>or</span></div>

          <button className="login-google" onClick={handleGoogle} disabled={loading}>
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" width="20" height="20" />
            Continue with Google
          </button>




      </div>
      
    </div>
  )
}

export default Login
