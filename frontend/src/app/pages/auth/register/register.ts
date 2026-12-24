import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../services/auth';
import { Router } from '@angular/router';

@Component({
	imports: [ReactiveFormsModule],
	selector: 'app-register',
	styleUrl: '../auth-page.scss',
	templateUrl: './register.html',
})
export class Register {
	private fb = inject(FormBuilder);
	private auth = inject(Auth);
	private router = inject(Router);

	form = this.fb.nonNullable.group({
		email: ['', [Validators.required, Validators.email]],
		password: ['', [Validators.required, Validators.minLength(8)]],
	});

	async register() {
		if (this.form.invalid) return;

		const { email, password } = this.form.getRawValue();

		const { data, error } = await this.auth.register(email, password);

		if (error) {
			console.log(error.message);
			return;
		}

		console.log('New user: ', data.user?.id);
		await this.router.navigate(['/onboarding']);
	}
}
