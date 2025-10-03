const Inicio = () => {
  return (
    <div className="text-white w-full flex flex-col gap-5 items-start pt-10">
      <h1 className="text-7xl cormorant-garamond-bold-italic">
        Momentos Que Brillan
      </h1>
      <p className="inter-medium text-left w-2/3">
        En cada momento especial hay un brillo único que merece ser recordado.
        Nuestras joyas están diseñadas para capturar esa esencia, convirtiéndose
        en un símbolo de elegancia, amor y eternidad. Porque no se trata solo de
        accesorios, sino de piezas que acompañan tu historia
      </p>
      <div className="inter-medium flex gap-4">
        <a href="" className="bg-white py-2 px-4 text-black rounded-2xl">
          Contactar
        </a>
        <a href="" className="bg-white py-2 px-4 text-black rounded-2xl">
          Catalogo
        </a>
      </div>
    </div>
  );
};

export default Inicio;
