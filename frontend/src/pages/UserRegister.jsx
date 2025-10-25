import React from 'react'
import '../styles/auth.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserRegister = () => {

	const navigate = useNavigate();
    const handleSubmit = async (e) => {
		e.preventDefault();
		const fullName = e.target['user-name'].value;
		const email = e.target['user-email'].value;
		const password = e.target['user-password'].value;
		
		try {
			const response = await axios.post('http://localhost:3000/api/auth/user/register', {
				fullName,
				email,
				password
			},{
				withCredentials: true
			});
			console.log('Registration successful:', response.data);
			navigate('/user/login');
			// You can redirect the user or show a success message here
		} catch (error) {
			console.error('Registration failed:', error.response ? error.response.data : error.message);
			// Handle registration errors here
		}
	};

	return (
		<div className="auth-page">
				<div className="auth-top">
					<a className="logo" href="/">Foodzilla</a>
				</div>
				<div className="auth-hero">
				<h1>Welcome to Foodzilla</h1>
				<p>Discover great food near you. Create your account to save favorites and place orders.</p>
			</div>

			<div className="auth-card">
				<div>
					<div className="form-title">Create an account</div>
					<div className="form-sub">Sign up as a user to order from food partners</div>
				</div>

					<form className="form" onSubmit={handleSubmit}>
						<div className="row">
							<div className="field">
								<label className="small" htmlFor="user-name">Full name</label>
								<div className="control">
									<span className="icon icon-user" aria-hidden="true"></span>
									<input id="user-name" className="input" placeholder="Jane Doe" />
								</div>
							</div>

							<div className="field">
								<label className="small" htmlFor="user-email">Email</label>
								<div className="control">
									<span className="icon icon-mail" aria-hidden="true"></span>
									<input id="user-email" className="input" type="email" placeholder="you@domain.com" />
								</div>
							</div>
						</div>

					<div className="field">
						<label className="small" htmlFor="user-password">Password</label>
						<div className="control">
							<span className="icon icon-lock" aria-hidden="true"></span>
							<input id="user-password" className="input" type="password" placeholder="Create a strong password" />
						</div>
					</div>

					<button className="btn" type="submit">Create account</button>

					<div className="footer-links small">
						<span>Already have an account?</span>
						<a className="link" href="/user/login">Sign in</a>
					</div>
				</form>
			</div>
		</div>
	)
}

export default UserRegister
