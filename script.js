const flipbook = new St.PageFlip(
        document.getElementsByClassName("flipbook")[0],
        {
    width: 600,       // ancho base de UNA página
    height: 800,      // alto base de UNA página
    size: "stretch",  // se ajusta al tamaño del contenedor
    autoSize: true,   // escala manteniendo proporción
    minWidth: 315,
    maxWidth: 2000,
    minHeight: 400,
    maxHeight: 3000,
    usePortrait: true,
    showCover: true,
    mobileScrollSupport: true,
  }
);

    // Cargar páginas (pueden ser imágenes o HTML)
    flipbook.loadFromImages([
        "pages/page1.jpg",
        "pages/page2.jpg",
        "pages/page3.jpg",
        "pages/page4.jpg",
        "pages/page5.jpg",
        "pages/page6.jpg",
        "pages/page7.jpg",
        "pages/page8.jpg"
    ]);