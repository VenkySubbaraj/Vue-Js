<template>
    <div class="login-container">
        <h2>Login</h2>
            <div class="form-group">
                <label>Email</label>
                <input type="email" v-model="email" placeholder="Enter your email" required />
            </div>

            <div class="form-group">
                <label>Password</label>
                <input type="password" v-model="password" placeholder="Enter your password" required />
            </div>

            <button type="submit" @click="handleLogin">Login</button>

            <div class="google-login-container">
                <button class="google-login-btn" @click="loginWithGoogle">
                    <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" class="google-icon" />
                    Login with Google
                </button>
            </div>


            <p class="signup-link">
                Don't have an account?
                <router-link to="/signup">Sign Up</router-link>
            </p>
    </div>
</template>


<script>
export default {
    name: "LoginForm",
    data () {
        return {
            email: '',
            password: ''
        };
    },
    methods: {
        handleLogin() {
            if (this.email === "test@example.com" && this.password === "example123") {
                this.$router.push("/home");
            } else {
                alert("Invalid email or password");
            }
        },
    },
    loginWithGoogle() {
        const clientid = "312640057764-6n4v01kh6b69jalodvq9teibq33r5fuv.apps.googleusercontent.com";
        const redirectUri = window.location.origin + "/home";
        const scope = "email profile";
        const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientid}&redirect_uri=${redirectUri}&response_type=token&scope=${scope}`;
        window.location.href = url;

    }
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

.google-login-container {
    margin: 20px 0 10px 0;
    text-align: center;
}

.google-login-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    padding: 12px;
    background: #fff;
    color: #444;
    font-size: 16px;
    border: 1px solid #ddd;
    border-radius: 6px;
    cursor: pointer;
    box-shadow: 0 2px 6px rgba(0,0,0,0.05);
    transition: background 0.3s, border-color 0.3s;
}

.google-login-btn:hover {
    background: #f7f7f7;
    border-color: #ff5e62;
}

.google-icon {
    width: 22px;
    height: 22px;
}

</style>
