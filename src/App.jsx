import { useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { CollectionBento } from './components/sections/CollectionBento';
import { WorksShowcase } from './components/sections/WorksShowcase';
import { CatalogSection } from './components/sections/CatalogSection';
import { SpecifierSection } from './components/sections/SpecifierSection';
import { ShowroomSection } from './components/sections/ShowroomSection';

function App() {
  const [activeCategory, setActiveCategory] = useState('todas');

  const handleSelectAndScrollCategory = (categoryId) => {
    setActiveCategory(categoryId);
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Header />

      <main>
        <HeroSection />
        <CollectionBento onSelectCategory={handleSelectAndScrollCategory} />
        <WorksShowcase />
        <CatalogSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <SpecifierSection />
        <ShowroomSection />
      </main>

      <Footer onSelectCategory={handleSelectAndScrollCategory} />
    </>
  );
}

export default App;
