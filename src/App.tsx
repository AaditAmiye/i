import { useState } from 'react';
import { BagItem, Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { ProductViewerSection } from './components/ProductViewerSection';
import { DisplayAndTouchSection } from './components/DisplayAndTouchSection';
import { DynamicIslandAndPerformance } from './components/DynamicIslandAndPerformance';
import { AiAndBatterySection } from './components/AiAndBatterySection';
import { WorkflowsAudioPortsSecurity } from './components/WorkflowsAudioPortsSecurity';
import { UpgraderAndLightSections } from './components/UpgraderAndLightSections';
import {
  BuyConfiguratorModal,
  CompareModelsModal,
  FilmModal,
  TechSpecsModal,
} from './components/BuyConfiguratorModal';
import { AppleFooter } from './components/AppleFooter';
import { MacConfiguration } from './utils/macbookLogic';

export default function App() {
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [filmModalOpen, setFilmModalOpen] = useState(false);
  const [specsModalOpen, setSpecsModalOpen] = useState(false);

  const handleAddToBag = (config: MacConfiguration, mrpInr: number, monthlyEmi6MoInr: number) => {
    setBagItems((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        config,
        mrpInr,
        monthlyEmi6MoInr,
      },
    ]);
  };

  const handleRemoveBagItem = (id: string) => {
    setBagItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  return (
    <div className="min-h-screen bg-black text-[#f5f5f7]">
      <Navbar
        bagItems={bagItems}
        onRemoveBagItem={handleRemoveBagItem}
        onClearBag={handleClearBag}
        onOpenBuyModal={() => setBuyModalOpen(true)}
        onOpenCompareModal={() => setCompareModalOpen(true)}
        onOpenSpecsModal={() => setSpecsModalOpen(true)}
      />

      <main>
        <HeroSection onOpenBuyModal={() => setBuyModalOpen(true)} />
        <HighlightsSection onOpenFilmModal={() => setFilmModalOpen(true)} />
        <ProductViewerSection onOpenCompareModal={() => setCompareModalOpen(true)} />
        <DisplayAndTouchSection />
        <DynamicIslandAndPerformance />
        <AiAndBatterySection />
        <WorkflowsAudioPortsSecurity />
        <UpgraderAndLightSections
          onOpenBuyModal={() => setBuyModalOpen(true)}
          onOpenCompareModal={() => setCompareModalOpen(true)}
        />
      </main>

      <AppleFooter />

      <BuyConfiguratorModal
        open={buyModalOpen}
        onClose={() => setBuyModalOpen(false)}
        onAddToBag={handleAddToBag}
      />
      <CompareModelsModal
        open={compareModalOpen}
        onClose={() => setCompareModalOpen(false)}
        onBuy={() => setBuyModalOpen(true)}
      />
      <FilmModal open={filmModalOpen} onClose={() => setFilmModalOpen(false)} />
      <TechSpecsModal open={specsModalOpen} onClose={() => setSpecsModalOpen(false)} />
    </div>
  );
}
