
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../Context/ShopContext';
import { supabase, supabaseConfigError } from '../lib/supabaseClient';
import './LoginSignup.css';

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const { user } = useShop();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (supabaseConfigError) {
      setMessage(supabaseConfigError);
      return;
    }

    if (!isLogin && !formData.name.trim()) {
      setMessage('Please enter your name');
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        // LOGIN EXISTING USER
        const { data, error } =
          await supabase.auth.signInWithPassword({
            email: formData.email,
            password: formData.password
          });

        if (error) throw error;

        setMessage('Login successful!');

        navigate('/');

      } else {
        // REGISTER NEW USER
        const { data, error } =
          await supabase.auth.signUp({
            email: formData.email,
            password: formData.password,
            options: {
              data: {
                full_name: formData.name
              }
            }
          });

        if (error) throw error;

        if (data.session) {
          setMessage('Account created successfully!');
          navigate('/');
        } else {
          setMessage(
            'Registration successful! Please check your email to verify your account.'
          );
        }
      }

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-signup">

      <form
        onSubmit={handleSubmit}
        className="login-container"
      >

        <h1>
          {isLogin ? 'LOGIN' : 'CREATE ACCOUNT'}
        </h1>

        <div className="login-fields">

          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            minLength={6}
            required
          />

        </div>

        {message && (
          <p className="auth-message" role="status">
            {message}
          </p>
        )}

        <button type="submit" disabled={loading}>
          {loading
            ? 'PLEASE WAIT...'
            : isLogin
              ? 'LOGIN'
              : 'SIGN UP'}
        </button>

        <p className="login-switch">
          {isLogin
            ? "Don't have an account?"
            : 'Already have an account?'}

          <span
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage('');
            }}
          >
            {isLogin ? ' Create Account' : ' Login'}
          </span>
        </p>

        <p className="login-terms">
          By continuing, you agree to our Terms and Conditions.
        </p>

        <Link to="/" className="back-home">
          Back to Shop
        </Link>

      </form>

    </div>
  );
};

export default LoginSignup;
