import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getDB } from '../database/db.js';
import dotenv from 'dotenv';

dotenv.config();
const db = getDB();

export const register = (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ message: 'Email, contraseña y nombre son requeridos' });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    db.run(
      'INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
      [email, hashedPassword, name],
      function(err) {
        if (err) {
          if (err.message.includes('UNIQUE')) {
            return res.status(400).json({ message: 'El email ya existe' });
          }
          return res.status(500).json({ message: 'Error al registrar usuario' });
        }

        const token = jwt.sign(
          { userId: this.lastID, email },
          process.env.JWT_SECRET,
          { expiresIn: '7d' }
        );

        res.status(201).json({
          message: 'Usuario registrado exitosamente',
          token,
          user: { id: this.lastID, email, name }
        });
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

export const login = (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email y contraseña son requeridos' });
    }

    db.get(
      'SELECT * FROM users WHERE email = ?',
      [email],
      (err, user) => {
        if (err) {
          return res.status(500).json({ message: 'Error en el servidor' });
        }

        if (!user) {
          return res.status(401).json({ message: 'Email o contraseña incorrectos' });
        }

        const isPasswordValid = bcrypt.compareSync(password, user.password);

        if (!isPasswordValid) {
          return res.status(401).json({ message: 'Email o contraseña incorrectos' });
        }

        const token = jwt.sign(
          { userId: user.id, email: user.email },
          process.env.JWT_SECRET,
          { expiresIn: '7d' }
        );

        res.json({
          message: 'Inicio de sesión exitoso',
          token,
          user: { id: user.id, email: user.email, name: user.name }
        });
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};
