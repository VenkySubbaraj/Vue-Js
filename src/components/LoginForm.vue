<template>
    <div class="login-container">
        <h2>Login</h2>
            <div class="form-group">
                <label>Email</label>
                <input type="email" placeholder="Enter your email" required />
            </div>

            <div class="form-group">
                <label>Password</label>
                <input type="password"  placeholder="Enter your password" required />
            </div>

            <button type="submit">Login</button>

            <p class="signup-link">
                Don't have an account?
                <router-link to="/signup">Sign Up</router-link>
            </p>
    </div>
</template>


<script>
export default {
    name: "LoginForm",
};
</script>


<style scoped>
body {
    font-family: Arial, sans-serif;
    background: linear-gradient(120deg, #ff9966, #ff5e62);
}

.login-container {
    background: #fff;
    max-width: 400px;
    margin: 60px auto;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.login-container h2 {
    text-align: center;
    margin-bottom: 20px;
    color: #333;
}

.form-group {
    margin-bottom: 15px;
}

label {
    display: block;
    margin-bottom: 6px;
    font-weight: bold;
    color: #555;
}

input {
    width: 100%;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 14px;
    transition: border-color 0.3s ease;
}

input:focus {
    border-color: #ff5e62;
    outline: none;
}

button {
    width: 100%;
    padding: 12px;
    background: #ff5e62;
    color: #fff;
    font-size: 16px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.3s ease;
}

button:hover {
    background: #ff9966;
}

.signup-link {
    text-align: center;
    margin-top: 15px;
}

.signup-link a {
    color: #ff5e62;
    text-decoration: none;
}

.signup-link a:hover {
    text-decoration: underline;
}
</style>
