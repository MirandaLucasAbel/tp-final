import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Navbar from '../Navbar'; // Ajusta la ruta si es necesario

// 1. **CORRECCIÓN:** Cambiar jest.mock por vi.mock
vi.mock('react-router-dom', () => ({
  // Devolvemos un componente Link simulado que renderiza un <a> simple
  Link: ({ to, children }) => <a href={to}>{children}</a>,
}));

describe('Navbar Component', () => {

  test('debe renderizar los tres enlaces de navegación con sus rutas correctas', () => {
    render(<Navbar />);

    // 1. Verificar el enlace "Inicio"
    const inicioLink = screen.getByRole('link', { name: /inicio/i });
    expect(inicioLink).toBeInTheDocument();
    expect(inicioLink).toHaveAttribute('href', '/');

    // 2. Verificar el enlace "Usuarios"
    const usuariosLink = screen.getByRole('link', { name: /usuarios/i });
    expect(usuariosLink).toBeInTheDocument();
    expect(usuariosLink).toHaveAttribute('href', '/usuarios');

    // 3. Verificar el enlace "Productos"
    const productosLink = screen.getByRole('link', { name: /productos/i });
    expect(productosLink).toBeInTheDocument();
    expect(productosLink).toHaveAttribute('href', '/productos');

    // 4. Verificar que el componente principal tenga la clase 'navbar'
    expect(screen.getByRole('navigation')).toHaveClass('navbar');
  });
});