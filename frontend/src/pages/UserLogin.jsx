import React from 'react'
import '../styles/auth.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserLogin = () => {
    const navigate = useNavigate();
	const handleSubmit = async (e) => {
		e.preventDefault();
		const email = e.target['login-email'].value;
		const password = e.target['login-password'].value;

		try {
			const response = await axios.post('http://localhost:3000/api/auth/user/login', {
				email,
				password
			},{
				withCredentials: true
			});
			console.log('Login successful:', response.data);
			// You can redirect the user or show a success message here
			navigate('/');
		} catch (error) {
			console.error('Login failed:', error.response ? error.response.data : error.message);
			// Handle login errors here
		}
	};


	return (
		<div className="auth-page">
				<div className="auth-top">
					<a className="logo" href="/">Foodzilla</a>
				</div>
				<div className="auth-hero">
				<h1>Welcome back</h1>
				<p>Sign in to continue ordering from your favorite places.</p>
			</div>

			<div className="auth-card">
				<div>
					<div className="form-title">Sign in</div>
					<div className="form-sub">Enter your account details</div>
				</div>

					<form className="form" onSubmit={handleSubmit}>
						<div className="field">
							<label className="small" htmlFor="login-email">Email</label>
							<div className="control">
								<span className="icon icon-mail" aria-hidden="true"></span>
								<input id="login-email" className="input" type="email" placeholder="you@domain.com" />
							</div>
						</div>

						<div className="field">
							<label className="small" htmlFor="login-password">Password</label>
							<div className="control">
								<span className="icon icon-lock" aria-hidden="true"></span>
								<input id="login-password" className="input" type="password" placeholder="••••••••" />
							</div>
						</div>

					<div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
						<label className="small" style={{display:'flex', alignItems:'center', gap:8}} htmlFor="remember">
							<input id="remember" type="checkbox" /> Remember
						</label>
						<a className="small link" href="#">Forgot?</a>
					</div>

					<button className="btn" type="submit">Sign in</button>

					<div className="footer-links small">
						<span>New to Foodzilla?</span>
						<a className="link" href="/user/register">Create account</a>
					</div>
				</form>
			</div>
		</div>
	)
}

export default UserLogin
