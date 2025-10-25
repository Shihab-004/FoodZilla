import React from 'react'
import '../styles/auth.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerLogin = () => {
	const navigate = useNavigate();
	const handleSubmit = async (e) => {
		e.preventDefault();
		const email = e.target['partner-email'].value;
		const password = e.target['partner-password'].value;

		try {
			const response = await axios.post('http://localhost:3000/api/auth/foodPartner/login', {
				email,
				password
			},{
				withCredentials: true
			});
			console.log('Partner login successful:', response.data);
			// You can redirect the partner or show a success message here
			navigate('/create-food');
		} catch (error) {
			console.error('Partner login failed:', error.response ? error.response.data : error.message);
			// Handle login errors here
		}

	};
	return (
		<div className="auth-page">
				<div className="auth-top">
					<a className="logo" href="/">Foodzilla</a>
				</div>
				<div className="auth-hero">
				<h1>Partner sign in</h1>
				<p>Access your partner dashboard and manage orders, menu and profile.</p>
			</div>

			<div className="auth-card">
				<div>
					<div className="form-title">Partner login</div>
					<div className="form-sub">Sign in with your partner account</div>
				</div>

					<form className="form" onSubmit={handleSubmit}>
						<div className="field">
							<label className="small" htmlFor="partner-email">Email</label>
							<div className="control">
								<span className="icon icon-mail" aria-hidden="true"></span>
								<input id="partner-email" className="input" type="email" placeholder="owner@restaurant.com" />
							</div>
						</div>

						<div className="field">
							<label className="small" htmlFor="partner-password">Password</label>
							<div className="control">
								<span className="icon icon-lock" aria-hidden="true"></span>
								<input id="partner-password" className="input" type="password" placeholder="••••••••" />
							</div>
						</div>

					<button className="btn" type="submit">Sign in</button>

					<div className="footer-links small">
						<span>Need an account?</span>
						<a className="link" href="/foodPartner/register">Create partner account</a>
					</div>
				</form>
			</div>
		</div>
	)
}

export default FoodPartnerLogin
