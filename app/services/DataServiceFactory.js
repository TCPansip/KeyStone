import { IndexedDBService } from './IndexedDBService.js';
import { SupabaseService } from './SupabaseService.js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../config/supabase.js';

const USE_SUPABASE = true; // Cambiar manualmente o según variable de entorno

export function createDataService() {
    if (USE_SUPABASE) {
        return new SupabaseService(SUPABASE_URL, SUPABASE_ANON_KEY);
    } else {
        return new IndexedDBService();
    }
}