import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/register_api";

import {
    Leaf,
    User,
    Mail,
    Phone,
    UserRound,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
} from "lucide-react";


function Register() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        const form = e.target;

        const userData = {
            fullname: form.fullname.value,
            email: form.email.value,
            number: Number(form.number.value),
            pwd: form.pwd.value,
            role: form.role.value,
        };

        try {
            const data = await registerUser(userData);

            console.log("Registration successful:", data);

            alert("Registration successful!");

            navigate("/login");
        } catch (error) {
            console.error("Registration error:", error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">

                {/* Left */}
                <div className="auth-banner register-banner">

                    <div className="brand">
                        <div className="brand-icon">
                            <Leaf size={25} />
                        </div>

                        <span>Farmer<span>Place</span></span>
                    </div>

                    <div className="banner-content">

                        <p className="small-title">JOIN OUR COMMUNITY</p>

                        <h1>
                            Start growing
                            <br />
                            <span>something great.</span>
                        </h1>

                        <p>
                            Create your FarmerPlace account and connect
                            with a growing community of farmers and customers.
                        </p>

                        <div className="benefits">

                            <div>
                                <span>✓</span>
                                Sell your farm products
                            </div>

                            <div>
                                <span>✓</span>
                                Connect with customers
                            </div>

                            <div>
                                <span>✓</span>
                                Manage your farm business
                            </div>

                        </div>

                    </div>

                    <div className="banner-footer">
                        🌾 Together we grow stronger.
                    </div>

                </div>

                {/* Right */}
                <div className="auth-form-section">
                    <div className="form-wrapper">

                        <div className="mobile-brand">
                            <div className="brand-icon">
                                <Leaf size={22} />
                            </div>
                            Farmer<span>Place</span>
                        </div>

                        <div className="form-heading">
                            <h2>Create your account 🌱</h2>
                            <p>Join FarmerPlace and start your journey.</p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="input-group">
                                <label>Full name</label>

                                <div className="input-wrapper">
                                    <User size={19} />

                                    <input
                                        type="text"
                                        name="fullname"
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </div>
                            </div>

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
                                <label>Mobile Number</label>

                                <div className="input-wrapper">
                                    <Phone size={19} />

                                    <input
                                        type="tel"
                                        name="number"
                                        placeholder="Enter 10-digit mobile number"
                                        maxLength="10"
                                        pattern="[0-9]{10}"
                                        inputMode="numeric"
                                        required
                                        onInput={(e) => {
                                            e.target.value = e.target.value
                                                .replace(/\D/g, "")
                                                .slice(0, 10);
                                        }}
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <label>Account Type</label>

                                <div className="custom-select-wrapper">
                                    <UserRound size={19} className="select-icon" />

                                    <select
                                        name="role"
                                        required
                                        defaultValue=""
                                    >
                                        <option value="" disabled>
                                            Select account type
                                        </option>

                                        <option value="Farmer">Farmer</option>
                                        <option value="Buyer">Buyer</option>
                                    </select>
                                </div>
                            </div>

                            <div className="input-group">
                                <label>Password</label>

                                <div className="input-wrapper">
                                    <Lock size={19} />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="pwd"
                                        placeholder="Create a strong password"
                                        minLength="6"
                                        required
                                    />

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

                            <label className="terms">
                                <input type="checkbox" required />

                                <span>
                                    I agree to the{" "}
                                    <a href="#terms">Terms & Conditions</a>{" "}
                                    and <a href="#privacy">Privacy Policy</a>.
                                </span>
                            </label>

                            <button className="primary-btn" type="submit">


                                {loading ? "Creating Account..." : "Create Account"}

                                {!loading && <ArrowRight size={19} />}

                            </button>

                        </form>

                        <div className="divider">
                            <span>or sign up with</span>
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
                            Already have an account?
                            <Link to="/login"> Sign in</Link>
                        </p>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Register;