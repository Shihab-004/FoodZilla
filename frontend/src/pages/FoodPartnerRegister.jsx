import React from 'react'
import '../styles/auth.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerRegister = () => {
	const navigate = useNavigate();
	const handleSubmit = async (e) => {
		e.preventDefault();
		// backend expects `name` for the foodPartner model
		const name = e.target['bp-name'].value;
		const email = e.target['bp-email'].value;
		const phone = e.target['bp-phone'].value;
		const address = e.target['bp-address'].value;
		const password = e.target['bp-password'].value;

		try {
			const response = await axios.post('http://localhost:3000/api/auth/foodPartner/register', {
				name,
				email,
				phone,
				address,
				password
			},{
				withCredentials: true
			});
			console.log('Registration successful:', response.data);
			navigate('/foodPartner/login');
		} catch (error) {
			console.error('Registration failed:', error.response ? error.response.data : error.message);
		}
	};

	return (
		<div className="auth-page">
				<div className="auth-top">
					<a className="logo" href="/">Foodzilla</a>
				</div>
				<div className="auth-hero">
				<h1>Partner with Foodzilla</h1>
				<p>Register your restaurant or food business to receive orders and reach more customers.</p>
			</div>

			<div className="auth-card">
				<div className="partner">
					<div className="form-title">Create partner account</div>
					<div className="form-sub">We'll review your submission before going live</div>
				</div>

					<form className="form" onSubmit={handleSubmit}>

						<div className="row">
							<div className="field">
								<label className="small" htmlFor="bp-name">Business name</label>
								<div className="control">
									<span className="icon icon-brief" aria-hidden="true"></span>
									<input id="bp-name" className="input" placeholder="e.g. The Great Pizza Co." />
								</div>
							</div>

							<div className="field">
								<label className="small" htmlFor="bp-email">Contact email</label>
								<div className="control">
									<span className="icon icon-mail" aria-hidden="true"></span>
									<input id="bp-email" className="input" type="email" placeholder="owner@restaurant.com" />
								</div>
							</div>
						</div>

						<div className="row">
							<div className="field">
								<label className="small" htmlFor="bp-phone">Phone number</label>
								<div className="control">
									<span className="icon icon-phone" aria-hidden="true"></span>
									<input id="bp-phone" className="input" type="tel" placeholder="+1 555 555 5555" />
								</div>
							</div>

                        
						</div>

						<div className="field">
							<label className="small" htmlFor="bp-address">Address</label>
							<div className="control">
								<span className="icon icon-address" aria-hidden="true"></span>
								<textarea id="bp-address" className="input" placeholder="Street address, city, postcode" />
							</div>
						</div>


						<div className="field">
							<label className="small" htmlFor="bp-password">Password</label>
							<div className="control">
								<span className="icon icon-lock" aria-hidden="true"></span>
								<input id="bp-password" className="input" type="password" placeholder="Choose a password" />
							</div>
						</div>

					<button className="btn" type="submit">Request partnership</button>

					<div className="footer-links small">
						<span>Already a partner?</span>
						<a className="link" href="/foodPartner/login">Sign in</a>
					</div>
				</form>
			</div>
		</div>
	)
}

export default FoodPartnerRegister
