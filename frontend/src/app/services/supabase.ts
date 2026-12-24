import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';

@Injectable({
	providedIn: 'root',
})
export class Supabase {
	readonly client = createClient(
		'http://127.0.0.1:54321',
		'sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH',
	);
}
