import SearchBar from "./components/SearchBar";
import Footer from "./components/Footer";
import './styles/general/index.css'
import FeaturedReview from "./components/mainPage/FeaturedReview";
import CategorySection from "./components/mainPage/CategorySection";
import RandomReview from "./components/mainPage/RandomReview";
import StatsComponent from "./components/mainPage/StatsComponent";

/*
Organización de la página principal
 - Parte de arriba común en todos lados (Barra de búsqueda, título, categorías, etc...)
 - Contenedor con: 
    - Reviews destacadas (una grande, otras dos debajo)
    - Todas las categorías en las que hay reviews
    - Estadísticas de los juegosç
    - Botón para una review aleatoria 
*/

function IndexPage() {
  return (
    <>
      <SearchBar />
      <main>
        <div className="pageContainer">
        <FeaturedReview />
        <CategorySection/>
        <StatsComponent />
        <RandomReview />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default IndexPage;
