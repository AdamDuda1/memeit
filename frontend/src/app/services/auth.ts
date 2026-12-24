import { Injectable, inject } from '@angular/core';
import { Supabase } from './supabase';

@Injectable({
	providedIn: 'root',
})
export class Auth {
	private supabase = inject(Supabase).client;

	register(email: string, password: string) {
		return this.supabase.auth.signUp({ email, password });
	}

	login(email: string, password: string) {
		return this.supabase.auth.signInWithPassword({ email, password });
	}

	logout() {
		return this.supabase.auth.signOut();
	}
}
