/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection, { CalmTheme } from './components/HeroSection';
import CatalogSection from './components/CatalogSection';
import LookbookSection from './components/LookbookSection';
import StorySection from './components/StorySection';
import ProductModal from './components/ProductModal';
import SavedLooksDrawer from './components/SavedLooksDrawer';
import Footer from './components/Footer';
import { PRODUCTS, ProductItem } from './data/catalog';

const SAVED_STORAGE_KEY = 'kasiproud_saved_looks_v1';
const THEME_STORAGE_KEY = 'kasiproud_calm_theme_v1';

export default function App() {
  const [theme, setTheme] = useState<CalmTheme>(() => {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'mist' || stored === 'mineral' || stored === 'dusk') {
        return stored;
      }
    } catch {
      // ignore storage errors
    }
    return 'mist';
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'dusk') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const handleToggleSave = (productId: string) => {
    setSavedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleInspectProductById = (productId: string) => {
    const match = PRODUCTS.find((p) => p.id === productId);
    if (match) setSelectedProduct(match);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        savedCount={savedIds.length}
        onOpenSaved={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          theme={theme}
          onChangeTheme={setTheme}
          onInspectProduct={handleInspectProductById}
        />

        <CatalogSection
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectProduct={setSelectedProduct}
        />

        <LookbookSection onInspectProduct={handleInspectProductById} />

        <StorySection />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        isSaved={selectedProduct ? savedIds.includes(selectedProduct.id) : false}
        onToggleSave={handleToggleSave}
        onClose={() => setSelectedProduct(null)}
      />

      <SavedLooksDrawer
        open={drawerOpen}
        savedIds={savedIds}
        onClose={() => setDrawerOpen(false)}
        onRemove={(id) =>
          setSavedIds((prev) => prev.filter((item) => item !== id))
        }
        onClearAll={() => setSavedIds([])}
        onInspectProduct={(product) => setSelectedProduct(product)}
      />
    </div>
  );
}
