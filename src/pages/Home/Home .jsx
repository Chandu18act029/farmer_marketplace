
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Home() {

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    return (
        <div className="home-page">

            <h1>
                Welcome to FarmerPlace 🌱
            </h1>

            <h2>
                Hello, {user?.fullname}
            </h2>

            <p>
                Your role: {user?.role}
            </p>

        </div>
    );
}

export default Home;