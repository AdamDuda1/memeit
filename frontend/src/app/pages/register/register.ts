import {Component, inject} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {Auth} from '../../services/auth';

@Component({
	imports: [
		ReactiveFormsModule
	],
	selector: 'app-register',
	styleUrl: './register.scss',
	templateUrl: './register.html',
})
export class Register {
	private fb = inject(FormBuilder);
	private auth = inject(Auth);

	form = this.fb.nonNullable.group({
		email: ['', [Validators.required, Validators.email]],
		password: ['', [Validators.required, Validators.minLength(8)]],
	});


}
