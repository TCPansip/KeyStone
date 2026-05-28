export class BaseView {
    render(template, data = {}) {
        // To be overridden
        return template;
    }
}