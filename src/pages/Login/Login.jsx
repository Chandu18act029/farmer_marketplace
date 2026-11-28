import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/login_api";
import {
    Leaf,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
} from "lucide-react";

function Login() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        const form = e.currentTarget;

        const loginData = {
            email: form.email.value,
            pwd: form.pwd.value,
        };

        console.log("Login data:", loginData);

        try {
            const data = await loginUser(loginData);

            console.log("Login successful:", data);

            // Save logged-in user
            localStorage.setItem(
                "user",
                JSON.stringify(data)
            );

            // Go to Home
            navigate("/home");

        } catch (error) {
            console.error("Login error:", error);

            setError(
                "Incorrect email or password"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">

                {/* Left Side */}
                <div className="auth-banner">
                    <div className="brand">
                        <div className="brand-icon">
                            <Leaf size={25} />
                        </div>

                        <span>Farmer<span>Place</span></span>
                    </div>

                    <div className="banner-content">
                        <p className="small-title">WELCOME BACK</p>

                        <h1>
                            Grow your future
                            <br />
                            with <span>FarmerPlace.</span>
                        </h1>

                        <p>
                            Connect with farmers, discover fresh products,
                            manage your farm and grow your agricultural business.
                        </p>

                        <div className="stats">
                            <div>
                                <strong>10K+</strong>
                                <span>Farmers</span>
                            </div>

                            <div>
                                <strong>5K+</strong>
                                <span>Products</span>
                            </div>

                            <div>
                                <strong>25+</strong>
                                <span>Locations</span>
                            </div>
                        </div>
                    </div>

                    <div className="banner-footer">
                        🌱 Empowering farmers. Growing communities.
                    </div>
                </div>

                {/* Right Side */}
                <div className="auth-form-section">
                    <div className="form-wrapper">

                        <div className="mobile-brand">
                            <div className="brand-icon">
                                <Leaf size={22} />
                            </div>
                            Farmer<span>Place</span>
                        </div>

                        <div className="form-heading">
                            <h2>Welcome back 👋</h2>
                            <p>Sign in to continue to your account.</p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="input-group">
                                <label>Email address</label>

                                <div className="input-wrapper">
                                    <Mail size={19} />

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <div className="label-row">
                                    <label>Password</label>
                                    <a href="#forgot">Forgot password?</a>
                                </div>

                                <div className="input-wrapper">
                                    <Lock size={19} />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="pwd"
                                        placeholder="Enter your password"
                                        required
                                    />s



                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <label className="remember">
                                <input type="checkbox" />
                                <span>Remember me</span>
                            </label>
                            {error && (
                                <div className="error-message">
                                    {error}
                                </div>
                            )}
                            <button
                                className="primary-btn"
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "Signing In..." : "Sign In"}
                            </button>

                        </form>

                        <div className="divider">
                            <span>or continue with</span>
                        </div>

                        <div className="social-buttons">
                            <button>
                                <span className="google-icon">G</span>
                                Google
                            </button>

                            <button>
                                <span>f</span>
                                Facebook
                            </button>
                        </div>

                        <p className="account-link">
                            Don't have an account?
                            <Link to="/register"> Create account</Link>
                        </p>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Login;