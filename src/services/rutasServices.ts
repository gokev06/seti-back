
import { pool } from '../Config/database';

class RutasService {

    // Consultar todas las rutas activas
    static async obtenerRutas() {
        const resultado = await pool.query(
            `SELECT
                id_ruta,
                nombre_ruta,
                descripcion_recorrido,
                corredor_vial,
                color_linea,
                buses_activos,
                estado,
                fecha_creacion
             FROM public.rutas
             WHERE estado = TRUE
             ORDER BY id_ruta ASC`
        );

        return resultado.rows;
    }

    // Registrar una ruta
    static async agregarRuta(
        nombreRuta: string,
        descripcionRecorrido: string,
        corredorVial: string,
        colorLinea: string,
        busesActivos: number
    ) {
        const resultado = await pool.query(
            `INSERT INTO public.rutas (
                nombre_ruta,
                descripcion_recorrido,
                corredor_vial,
                color_linea,
                buses_activos
            )
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [
                nombreRuta,
                descripcionRecorrido,
                corredorVial,
                colorLinea,
                busesActivos
            ]
        );

        return resultado.rows[0];
    }

    // Eliminar una ruta
    static async eliminarRuta(idRuta: number) {
        const resultado = await pool.query(
            `DELETE FROM public.rutas
             WHERE id_ruta = $1
             RETURNING *`,
            [idRuta]
        );

        return resultado.rows[0];
    }

    static async obtenerFlotaEnMovimiento(): Promise<number> {
    const query = `
      SELECT COALESCE(SUM(buses_activos), 0)::int AS total_buses
      FROM rutas
      WHERE estado = true;
    `;

    const result = await pool.query(query);
    return Number(result.rows[0]?.total_buses ?? 0);
  }
}

export default RutasService;
