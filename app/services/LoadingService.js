import { LoadingOverlay } from '../views/components/LoadingOverlay.js';

export class LoadingService {
    show() {
        LoadingOverlay.show();
    }

    hide() {
        LoadingOverlay.hide();
    }

    async wrap(promise) {
        this.show();
        try {
            return await promise;
        } finally {
            this.hide();
        }
    }
}