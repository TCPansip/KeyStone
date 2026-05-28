/**
 * Utilidades de sanitización usando DOMPurify.
 * DOMPurify se espera como variable global (cargada vía CDN).
 */

const DEFAULT_HTML_CONFIG = {
    ALLOWED_TAGS: [
        'span', 'b', 'i', 'strong', 'em', 'br', 'p', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'ul', 'ol', 'li', 'a', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
        'button', 'input', 'select', 'option', 'textarea', 'label', 'form',
        'img', 'svg', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon',
        'text', 'g', 'defs', 'clipPath', 'mask', 'pattern', 'use',
        'header', 'main', 'footer', 'nav', 'aside', 'section', 'article',
        'figure', 'figcaption', 'blockquote', 'pre', 'code'
    ],
    ALLOWED_ATTR: [
        'class', 'style', 'id', 'name', 'type', 'value', 'placeholder', 'required',
        'selected', 'disabled', 'readonly', 'href', 'target', 'rel', 'src', 'alt',
        'width', 'height', 'viewBox', 'fill', 'stroke', 'stroke-width',
        'd', 'cx', 'cy', 'r', 'x', 'y', 'x1', 'y1', 'x2', 'y2',
        'transform', 'opacity', 'data-action', 'data-type', 'data-id', 'data-key',
        'data-card', 'data-tab', 'data-subtab', 'data-route', 'onclick'
    ],
    ALLOWED_DATA_ATTR: true,
    ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|tel):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i
};

const STRING_CONFIG = { ALLOWED_TAGS: [], ALLOWED_ATTR: [] };

/**
 * Sanitiza un fragmento de HTML que puede contener etiquetas de presentación.
 * @param {string} html - HTML a sanitizar
 * @returns {string} HTML seguro
 */
export function sanitizeHTML(html) {
    if (typeof html !== 'string') return '';
    return window.DOMPurify.sanitize(html, DEFAULT_HTML_CONFIG);
}

/**
 * Sanitiza una cadena de texto, eliminando cualquier HTML o script.
 * Útil para valores que se almacenarán (nombres, descripciones, etc.).
 * @param {string} str - Texto a limpiar
 * @returns {string} Texto plano seguro
 */
export function sanitizeString(str) {
    if (typeof str !== 'string') return str;
    return window.DOMPurify.sanitize(str, STRING_CONFIG);
}

/**
 * Sanitiza un objeto plano, recorriendo sus claves y aplicando sanitización a los strings.
 * @param {Object} data - Objeto con los datos a limpiar
 * @returns {Object} Objeto con los valores string sanitizados
 */
export function sanitizeObject(data) {
    const cleaned = {};
    for (const [key, value] of Object.entries(data)) {
        if (typeof value === 'string') {
            cleaned[key] = sanitizeString(value);
        } else if (Array.isArray(value)) {
            cleaned[key] = value.map(item => typeof item === 'string' ? sanitizeString(item) : item);
        } else {
            cleaned[key] = value;
        }
    }
    return cleaned;
}