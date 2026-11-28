const API_URL = "http://localhost:8080/api";

export const loginUser = async (loginData) => {
    const response = await fetch(`${API_URL}/users/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Incorrect email or password"
        );
    }

    return data;
};