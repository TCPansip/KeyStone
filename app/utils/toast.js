import { ToastView } from '../views/components/ToastView.js';
export function showToast(message, type) {
    ToastView.show(message, type);
}