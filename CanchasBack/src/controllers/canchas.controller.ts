import { Request, Response } from 'express';
import { getConnection } from '../config/database';
import { Cancha } from '../models/cancha.model';

export const getCanchas = async (req: Request, res: Response): Promise<void> => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query(`
      SELECT c.id_cancha,
             c.nombre,
             CONVERT(VARCHAR(5), c.hora_inicio, 108) as hora_inicio,
             CONVERT(VARCHAR(5), c.hora_termino, 108) as hora_termino,
             c.afiliado,
             a.nombre as afiliado_nombre,
             a.apellido1 as afiliado_apellido1,
             a.apellido2 as afiliado_apellido2
      FROM canchas c
      LEFT JOIN afiliados a ON c.afiliado = a.id_afiliado
    `);
    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener canchas', error });
  }
};

export const getCanchaById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const pool = await getConnection();
    const result = await pool
      .request()
      .input('id', id)
      .query(`
        SELECT c.id_cancha,
               c.nombre,
               CONVERT(VARCHAR(5), c.hora_inicio, 108) as hora_inicio,
               CONVERT(VARCHAR(5), c.hora_termino, 108) as hora_termino,
               c.afiliado,
               a.nombre as afiliado_nombre,
               a.apellido1 as afiliado_apellido1,
               a.apellido2 as afiliado_apellido2
        FROM canchas c
        LEFT JOIN afiliados a ON c.afiliado = a.id_afiliado
        WHERE c.id_cancha = @id
      `);
    
    if (result.recordset.length === 0) {
      res.status(404).json({ message: 'Cancha no encontrada' });
      return;
    }
    
    res.json(result.recordset[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener cancha', error });
  }
};

export const createCancha = async (req: Request, res: Response): Promise<void> => {
  try {
    const cancha: Cancha = req.body;
    const pool = await getConnection();
    
    const result = await pool
      .request()
      .input('nombre', cancha.nombre)
      .input('hora_inicio', cancha.hora_inicio)
      .input('hora_termino', cancha.hora_termino)
      .input('afiliado', cancha.afiliado || null)
      .query(`
        INSERT INTO canchas (nombre, hora_inicio, hora_termino, afiliado)
        VALUES (@nombre, @hora_inicio, @hora_termino, @afiliado);
        SELECT SCOPE_IDENTITY() AS id;
      `);
    
    res.status(201).json({ 
      message: 'Cancha creada exitosamente',
      id: result.recordset[0].id 
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear cancha', error });
  }
};

export const updateCancha = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const cancha: Cancha = req.body;
    const pool = await getConnection();
    
    await pool
      .request()
      .input('id', id)
      .input('nombre', cancha.nombre)
      .input('hora_inicio', cancha.hora_inicio)
      .input('hora_termino', cancha.hora_termino)
      .input('afiliado', cancha.afiliado || null)
      .query(`
        UPDATE canchas 
        SET nombre = @nombre,
            hora_inicio = @hora_inicio,
            hora_termino = @hora_termino,
            afiliado = @afiliado
        WHERE id_cancha = @id
      `);
    
    res.json({ message: 'Cancha actualizada exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar cancha', error });
  }
};

export const deleteCancha = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const pool = await getConnection();
    
    await pool
      .request()
      .input('id', id)
      .query('DELETE FROM canchas WHERE id_cancha = @id');
    
    res.json({ message: 'Cancha eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar cancha', error });
  }
};
