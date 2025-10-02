import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Card from '../Card'; // Asegúrate de que la ruta sea correcta

describe('Card Component', () => {

  // Test 1: Renderiza la tarjeta con solo el título
  test('debe renderizar la tarjeta con solo el título', () => {
    const titleText = 'Título del Test';
    render(<Card title={titleText} />);
    
    // Verifica que el título esté presente
    expect(screen.getByRole('heading', { level: 3, name: titleText })).toBeInTheDocument();
    
    // Verifica que la descripción y la imagen NO estén presentes
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.queryByText(/./)).not.toHaveClass('card-content'); // No debería haber ningún <p>
  });

  // ---

  // Test 2: Renderiza la tarjeta con todos los props (título, descripción, imagen)
  test('debe renderizar el título, la descripción y la imagen cuando se proporcionan', () => {
    const titleText = 'Mi Tarjeta Completa';
    const descriptionText = 'Esta es una descripción detallada.';
    const imageUrl = 'test-image.png';

    render(
      <Card 
        title={titleText} 
        description={descriptionText} 
        image={imageUrl} 
      />
    );

    // Verifica el título
    expect(screen.getByRole('heading', { name: titleText })).toBeInTheDocument();
    
    // Verifica la descripción
    expect(screen.getByText(descriptionText)).toBeInTheDocument();
    
    // Verifica la imagen y sus atributos
    const imageElement = screen.getByRole('img', { name: titleText });
    expect(imageElement).toBeInTheDocument();
    expect(imageElement).toHaveAttribute('src', imageUrl);
    expect(imageElement).toHaveAttribute('alt', titleText);
  });
  
  // ---

  // Test 3: Renderiza contenido adicional (children)
  test('debe renderizar los elementos children pasados al componente', () => {
    const buttonText = 'Click Aquí';
    
    render(
      <Card title="Con Children">
        <button>{buttonText}</button>
      </Card>
    );

    // Verifica que el botón, pasado como children, esté presente
    const buttonElement = screen.getByRole('button', { name: buttonText });
    expect(buttonElement).toBeInTheDocument();
  });

  // ---

  // Test 4: La descripción no se renderiza si es nula o indefinida
  test('NO debe renderizar la etiqueta <p> si la descripción es nula', () => {
    render(<Card title="Sin Descripción" description={null} />);
    
    // RTL no ofrece una forma sencilla de buscar una etiqueta vacía,
    // así que verificamos que el texto de descripción esperado no esté
    const contentDiv = screen.getByText('Sin Descripción').closest('.card-content');
    
    // Verificamos que no exista un elemento <p> dentro del card-content
    expect(contentDiv.querySelector('p')).not.toBeInTheDocument();
  });
});