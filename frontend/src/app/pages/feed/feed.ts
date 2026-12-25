import { Component, inject, OnInit, signal } from '@angular/core';
import { Auth } from '../../services/auth';

@Component({
	imports: [],
	selector: 'app-feed',
	styleUrl: './feed.scss',
	templateUrl: './feed.html',
})
export class Feed implements OnInit {
	private auth = inject(Auth);

	email = signal<string>("");

	async ngOnInit() {
		this.email.set((await this.auth.getUser()).data?.user?.email ?? "email undefined!");
	}
}
