
import { Request, Response } from 'express';
import RutasService from '../services/rutasServices';

// Consultar rutas
export const obtenerRutas = async (req: Request, res: Response) => {
    try {
        const rutas = await RutasService.obtenerRutas();

        return res.status(200).json({
            status: 'success',
            message: 'Rutas consultadas correctamente',
            data: rutas
        });

    } catch (error) {
        console.error('Error al consultar rutas:', error);

        return res.status(500).json({
            status: 'error',
            message: 'Error al consultar las rutas'
        });
    }
};

// Agregar ruta
export const agregarRuta = async (req: Request, res: Response) => {
    try {
        const {
            nombre_ruta,
            descripcion_recorrido,
            corredor_vial,
            color_linea,
            buses_activos
        } = req.body;

        if (
            !nombre_ruta ||
            !descripcion_recorrido ||
            !corredor_vial ||
            !color_linea
        ) {
            return res.status(400).json({
                status: 'error',
                message: 'Todos los campos de la ruta son obligatorios'
            });
        }

        const cantidadBuses = buses_activos ?? 0;

        if (
            !Number.isInteger(Number(cantidadBuses)) ||
            Number(cantidadBuses) < 0
        ) {
            return res.status(400).json({
                status: 'error',
                message: 'La cantidad de buses debe ser un número entero igual o mayor a cero'
            });
        }

        const nuevaRuta = await RutasService.agregarRuta(
            nombre_ruta.trim(),
            descripcion_recorrido.trim(),
            corredor_vial.trim(),
            color_linea.trim(),
            Number(cantidadBuses)
        );

        return res.status(201).json({
            status: 'success',
            message: 'Ruta registrada correctamente',
            data: nuevaRuta
        });

    } catch (error: any) {
        console.error('Error al registrar ruta:', error);

        if (error.code === '23505') {
            return res.status(409).json({
                status: 'error',
                message: 'Este color ya está asignado a otra ruta'
            });
        }

        return res.status(500).json({
            status: 'error',
            message: 'Error al registrar la ruta'
        });
    }
};

// Eliminar ruta
export const eliminarRuta = async (req: Request, res: Response) => {
    try {
        const idRuta = Number(req.params.id);

        if (!Number.isInteger(idRuta) || idRuta <= 0) {
            return res.status(400).json({
                status: 'error',
                message: 'El identificador de la ruta no es válido'
            });
        }

        const rutaEliminada = await RutasService.eliminarRuta(idRuta);

        if (!rutaEliminada) {
            return res.status(404).json({
                status: 'error',
                message: 'La ruta que intentas eliminar no existe'
            });
        }

        return res.status(200).json({
            status: 'success',
            message: 'Ruta eliminada correctamente',
            data: rutaEliminada
        });

    } catch (error) {
        console.error('Error al eliminar ruta:', error);

        return res.status(500).json({
            status: 'error',
            message: 'Error al eliminar la ruta'
        });
    }

    
};


// Consultar flota en movimiento
export const obtenerFlotaEnMovimiento = async (req: Request, res: Response) => {
  try {
    const totalBuses = await RutasService.obtenerFlotaEnMovimiento();

    return res.status(200).json({
      status: 'success',
      message: 'Flota en movimiento consultada correctamente',
      data: {
        buses_en_movimiento: totalBuses,
      },
    });
  } catch (error) {
    console.error('Error al consultar flota en movimiento:', error);

    return res.status(500).json({
      status: 'error',
      message: 'Error al consultar la flota en movimiento',
    });
  }
};