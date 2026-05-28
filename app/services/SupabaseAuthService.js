import { IAuthService } from '../interfaces/IAuthService.js';

export class SupabaseAuthService extends IAuthService {
    constructor(url, key) {
        super();
        this.client = supabase.createClient(url, key);
        this._user = null;
        this._role = null;
        this._initPromise = this._loadSession(); // guardamos la promesa
    }

    async _loadSession() {
        const { data: { session } } = await this.client.auth.getSession();
        this._user = session?.user ?? null;
        if (this._user) {
            await this._loadRole();
        }
    }

    async _loadRole() {
        if (!this._user) return;
        try {
            const { data, error } = await this.client
                .from('profiles')
                .select('role')
                .eq('id', this._user.id)
                .maybeSingle();
            if (error) throw error;
            this._role = data?.role || 'Usuario';
        } catch (err) {
            console.error('Error al cargar el rol desde Supabase:', err);
            this._role = 'Usuario';
        }
    }

    async waitForInit() {
        if (this._initPromise) await this._initPromise;
    }

    get user() { return this._user; }

    async login({ email, password }) {
        const { data, error } = await this.client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        this._user = data.user;
        await this._loadRole();
        return true;
    }

    async logout() {
        await this.client.auth.signOut();
        this._user = null;
        this._role = null;
    }

    isAuthenticated() {
        return !!this._user;
    }

    getUser() {
        if (!this._user) return null;
        return {
            name: this._user.email,
            role: this._role || 'Usuario',
            email: this._user.email
        };
    }
}