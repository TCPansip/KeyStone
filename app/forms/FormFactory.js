import { BaseForm } from "./BaseForm.js";

export class FormFactory {
  constructor() {
    this._cache = {};
  }

  async loadSchema(name) {
    if (this._cache[name]) return this._cache[name];
    const response = await fetch(`forms/schemas/${name}.json`);
    const schema = await response.json();
    this._cache[name] = schema;
    return schema;
  }

  async createForm(name) {
    const schema = await this.loadSchema(name);
    return new BaseForm(schema);
  }
}