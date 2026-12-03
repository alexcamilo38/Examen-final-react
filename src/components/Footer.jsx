// Podemos visualisar lo que esta en el footer
function Footer() {
  const anio = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* podemos visualisar lo que esta en el  footer*/ }
      <p>
         {anio} Examen Final· Alex camilo vergara flor · Numero de ficha 3223899
      </p>
       {/* podemos visualisar las apis que estan en el footer*/ }
      <p className="footer__apis">
        Datos de prueba:{' '}
        <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer">
          FakeStoreAPI
        </a>{' '}
        y{' '}
        <a href="https://dummyjson.com" target="_blank" rel="noreferrer">
          DummyJSON
        </a>
      </p>
    </footer>
  );
}

export default Footer;
