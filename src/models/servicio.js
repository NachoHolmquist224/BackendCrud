import mongoose, { Schema } from "mongoose";

const ServicioSchema = new Schema(
  {
    nombreServicio: {
      type: String,
      required: true,
      unique: true,
      minlength: 5,
      maxlength: 100,
      trim: true,
    },
    precio: {
      type: Number,
      required: true,
      min: 50,
    },
    imagen: {
      type: String,
      required: true,
      validate: {
        validator: (valor) => {
          return /^https:\/\/.+\.(jpg|jpeg|png|webp|avif|svg)$/.test(valor);
        },
      },
    },
    categoria: {
      type: Schema.Types.ObjectId,
      ref: "categoria",
      required: true,
    },
    descripcion: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 500,
    },
  },
  {
    timestamps: true,
  },
);

const Servicio = mongoose.model("servicio", ServicioSchema);

export default Servicio;
