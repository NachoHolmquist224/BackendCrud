import Categoria from "../models/categoria.js";

export const crearCategoria = async (req, res) =>{
    try {
        const categoriaNueva = new Categoria(req.body)
        const respuesta = await categoriaNueva.save()
        console.log(respuesta)
        res.status(201).json({mensaje:"Categoria creada exitosamente"})
    } catch (error) {
        console.error(error);
        res.status(500).json({mensaje:"Se produjo un error al crear una categoria"})
        
    }
}

export const listarCategorias = async (req, res) =>{
    try {
        const categorias = await Categoria.find();
        res.status(200).json(categorias);
        
    } catch (error) {       
        console.error(error)
        res.status(500).json({mensaje:"Se produjo un error al listar las categorias"})
        
    }
}