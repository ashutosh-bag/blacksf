import { BioconversionCycle } from "@/components/BioconversionCycle";
import { EngineersClosing } from "@/components/EngineersClosing";
import { FloatingNav } from "@/components/FloatingNav";
import { HeroWindowZoom } from "@/components/HeroWindowZoom";
import { ImpactManifesto } from "@/components/ImpactManifesto";
import { ManifestoPillars } from "@/components/ManifestoPillars";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <FloatingNav />
      <main className="flex-1">
        <HeroWindowZoom />
        <ManifestoPillars />
        <BioconversionCycle />
        <ImpactManifesto />
        <EngineersClosing />
      </main>
      <SiteFooter />
    </>
  );
}
