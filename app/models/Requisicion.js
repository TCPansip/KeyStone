import { BaseModel } from "./BaseModel.js";

export class Requisicion extends BaseModel {
  constructor(data = {}) {
    super({
      requisicion_id: "",
      fecha_pedido: "",
      fecha_recepcion: "",
      factura_id: "",
      proyecto_id: "",
      tarea_id: "",
      observaciones: "",
      ...data,
    });
  }
}