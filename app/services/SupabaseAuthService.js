import { IAuthService } from '../interfaces/IAuthService.js';

export class SupabaseAuthService extends IAuthService {
    constructor(url, key) {
        super();
        this.client = supabase.createClient(url, key);
        // Cargar sesión existente
        this._loadSession();
    }

    async _loadSession() {
        const { data: { session } } = await this.client.auth.getSession();
        this._user = session?.user ?? null;
    }

    get user() { return this._user; }

    async login({ email, password }) {
        const { data, error } = await this.client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        this._user = data.user;
        return true;
    }

    async logout() {
        await this.client.auth.signOut();
        this._user = null;
    }

    isAuthenticated() {
        return !!this._user;
    }

    getUser() {
        // Podemos devolver un objeto con el rol (puede venir de los metadatos)
        return {
            name: this._user?.email,
            role: this._user?.app_metadata?.role || 'Usuario',
            email: this._user?.email
        };
    }
}