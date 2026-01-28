import { Request, Response } from 'express';
import { getConnection } from '../config/database';
import { Afiliado } from '../models/afiliado.model';

export const getAfiliados = async (req: Request, res: Response): Promise<void> => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query('SELECT * FROM afiliados');
    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener afiliados', error });
  }
};

export const getAfiliadoById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const pool = await getConnection();
    const result = await pool
      .request()
      .input('id', id)
      .query('SELECT * FROM afiliados WHERE id_afiliado = @id');
    
    if (result.recordset.length === 0) {
      res.status(404).json({ message: 'Afiliado no encontrado' });
      return;
    }
    
    res.json(result.recordset[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener afiliado', error });
  }
};

export const createAfiliado = async (req: Request, res: Response): Promise<void> => {
  try {
    const afiliado: Afiliado = req.body;
    const pool = await getConnection();
    
    const result = await pool
      .request()
      .input('nombre', afiliado.nombre)
      .input('apellido1', afiliado.apellido1)
      .input('apellido2', afiliado.apellido2 || null)
      .input('rut', afiliado.rut)
      .input('fecha_inicio', afiliado.fecha_inicio)
      .input('fecha_termino', afiliado.fecha_termino || null)
      .input('telefono', afiliado.telefono || null)
      .input('correo', afiliado.correo || null)
      .input('cuenta_banco', afiliado.cuenta_banco || null)
      .query(`
        INSERT INTO afiliados 
        (nombre, apellido1, apellido2, rut, fecha_inicio, fecha_termino, telefono, correo, cuenta_banco)
        VALUES (@nombre, @apellido1, @apellido2, @rut, @fecha_inicio, @fecha_termino, @telefono, @correo, @cuenta_banco);
        SELECT SCOPE_IDENTITY() AS id;
      `);
    
    res.status(201).json({ 
      message: 'Afiliado creado exitosamente',
      id: result.recordset[0].id 
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear afiliado', error });
  }
};

export const updateAfiliado = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const afiliado: Afiliado = req.body;
    const pool = await getConnection();
    
    await pool
      .request()
      .input('id', id)
      .input('nombre', afiliado.nombre)
      .input('apellido1', afiliado.apellido1)
      .input('apellido2', afiliado.apellido2 || null)
      .input('rut', afiliado.rut)
      .input('fecha_inicio', afiliado.fecha_inicio)
      .input('fecha_termino', afiliado.fecha_termino || null)
      .input('telefono', afiliado.telefono || null)
      .input('correo', afiliado.correo || null)
      .input('cuenta_banco', afiliado.cuenta_banco || null)
      .query(`
        UPDATE afiliados 
        SET nombre = @nombre,
            apellido1 = @apellido1,
            apellido2 = @apellido2,
            rut = @rut,
            fecha_inicio = @fecha_inicio,
            fecha_termino = @fecha_termino,
            telefono = @telefono,
            correo = @correo,
            cuenta_banco = @cuenta_banco
        WHERE id_afiliado = @id
      `);
    
    res.json({ message: 'Afiliado actualizado exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar afiliado', error });
  }
};

export const deleteAfiliado = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const pool = await getConnection();
    
    await pool
      .request()
      .input('id', id)
      .query('DELETE FROM afiliados WHERE id_afiliado = @id');
    
    res.json({ message: 'Afiliado eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar afiliado', error });
  }
};
