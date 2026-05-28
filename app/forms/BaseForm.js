export class BaseForm {
  constructor(schema) {
    this.schema = schema;
  }

  validate(data) {
    const errors = [];
    this.schema.fields.forEach((field) => {
      if (field.required && !data[field.name]) {
        errors.push({ field: field.name, message: `${field.label} es requerido` });
      }
      if (field.min && data[field.name] && data[field.name].length < field.min) {
        errors.push({ field: field.name, message: `${field.label} debe tener al menos ${field.min} caracteres` });
      }
      if (field.type === "email" && data[field.name] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data[field.name])) {
        errors.push({ field: field.name, message: "Email no válido" });
      }
    });
    return errors;
  }
}