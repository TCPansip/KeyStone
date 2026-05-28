import { BaseController } from './BaseController.js';
import { BaseView } from '../views/BaseView.js';

export class PlaceholderController extends BaseController {
  constructor(container) {
    super(container);
    this.view = new BaseView('main-content');
  }
  init() {
    const hash = window.location.hash.slice(1);
    this.view.render(`
      <div class="placeholder-page">
        <i class="fas fa-tools fa-3x"></i>
        <h2>${hash.toUpperCase()}</h2>
        <p>Esta sección estará disponible próximamente.</p>
      </div>
    `);
  }
}