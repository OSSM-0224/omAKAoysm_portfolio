import type { MobileApp } from "../../data/screens";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface AppScreenProps {
  apps: MobileApp[];
  activeId: string;
}

/**
 * The live surface of the 3D phone.
 *
 * Every app's screenshot is mounted at once and stacked, so switching tabs is a
 * cross-fade between two already-decoded images instead of a request for a new
 * one. The mockup's screen is regular DOM composited under the canvas, which
 * means a tab change never reloads a texture or blanks the glass.
 */
export function AppScreen({ apps, activeId }: AppScreenProps) {
  const reduced = useReducedMotion();

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        background: "#0a0a0c",
        overflow: "hidden",
      }}
    >
      {apps.map((app) => {
        const active = app.id === activeId;
        return (
          <img
            key={app.id}
            src={app.screenshots[0]}
            alt=""
            draggable={false}
            decoding="async"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: active ? 1 : 0,
              transition: reduced
                ? "none"
                : "opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)",
              willChange: "opacity",
            }}
          />
        );
      })}
    </div>
  );
}
