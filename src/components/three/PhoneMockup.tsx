import { IPhoneMockup } from "react-3d-mockups";
import type { MobileApp } from "../../data/screens";
import { AppScreen } from "./AppScreen";

interface PhoneMockupProps {
  apps: MobileApp[];
  activeId: string;
}

/**
 * The heavy half of the mobile stage: react-3d-mockups builds the iPhone (and
 * its own WebGL canvas) at runtime and composites the live screen DOM onto the
 * glass. Kept in its own module so `DeferredPhoneMockup` can load it lazily.
 */
export function PhoneMockup({ apps, activeId }: PhoneMockupProps) {
  const active = apps.find((app) => app.id === activeId) ?? apps[0];

  return (
    <IPhoneMockup
      variant="18pro"
      color="#ffffff"
      float
      label={`3D preview of ${active?.name ?? "the selected app"}`}
      style={{ width: "100%", height: "100%" }}
    >
      <IPhoneMockup.Screen surfaceBackground="#0a0a0c">
        <AppScreen apps={apps} activeId={activeId} />
      </IPhoneMockup.Screen>
    </IPhoneMockup>
  );
}
