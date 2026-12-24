import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../services/auth';
import { Router } from '@angular/router';

@Component({
	imports: [ReactiveFormsModule],
	selector: 'app-login',
	styleUrl: '../auth-page.scss',
	templateUrl: './login.html',
})
export class Login {
	private fb = inject(FormBuilder);
	private auth = inject(Auth);
	private router = inject(Router);

	form = this.fb.nonNullable.group({
		email: ['', [Validators.required, Validators.email]],
		password: ['', Validators.required],
	});

	async login() {
		if (this.form.invalid) return;

		const { email, password } = this.form.getRawValue();

		const { error } = await this.auth.login(email, password);

		if (error) {
			console.error(error.message);
			return;
		}

		await this.router.navigate(['/feed']);
	}
}
