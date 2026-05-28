import { BaseController } from '../BaseController.js';

export class ProyectoOperacionesController extends BaseController {
    constructor(container, projectId) {
        super(container);
        this.projectId = projectId;
    }

    init(targetContainer) {
        targetContainer.innerHTML = '<p>Operaciones no implementadas</p>';
    }
}