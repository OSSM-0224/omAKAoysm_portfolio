import React, { Component, Suspense, useEffect, useRef, useState } from "react";
import type { MobileApp } from "../../data/screens";

const PhoneMockup = React.lazy(() =>
  import("./PhoneMockup").then((module) => ({
    default: module.PhoneMockup,
  })),
);

interface DeferredPhoneMockupProps {
  apps: MobileApp[];
  activeId: string;
}

interface StaticPhoneProps extends DeferredPhoneMockupProps {
  loading?: boolean;
}

/**
 * A CSS stand-in shaped like the real device. It is used before the WebGL
 * chunk has been fetched and if the canvas cannot mount, so the stage never
 * collapses to an empty box and the active screenshot is always visible.
 */
const StaticPhone: React.FC<StaticPhoneProps> = ({
  apps,
  activeId,
  loading = false,
}) => {
  const active = apps.find((app) => app.id === activeId) ?? apps[0];

  return (
    <div aria-hidden="true" className="relative h-full w-full select-none">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex aspect-[146/294] h-[82%] items-center justify-center rounded-[2.1rem] border border-[#ff7900]/25 bg-[#0a0a0c] p-2 shadow-[0_0_50px_rgba(255,85,0,0.14)]">
          {active && (
            <img
              src={active.screenshots[0]}
              alt=""
              className={`h-full w-full rounded-[1.6rem] object-cover transition-opacity duration-300 ${
                loading ? "opacity-30 saturate-50" : "opacity-100"
              }`}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          )}
          {loading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <span className="h-6 w-6 animate-spin rounded-full border border-[#ff7900]/20 border-t-[#ff7900] motion-reduce:animate-none" />
              <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-[#ffb066]/80">
                Loading 3D object
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

class MockupBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * The WebGL phone is heavy, and it lives below the fold. Fetch and mount it a
 * screen early instead of blocking first paint; until then (or if WebGL fails)
 * the static phone keeps the active screenshot on stage.
 */
export const DeferredPhoneMockup: React.FC<DeferredPhoneMockupProps> = ({
  apps,
  activeId,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [mount, setMount] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || mount) return;

    if (typeof IntersectionObserver === "undefined") {
      setMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setMount(true);
        observer.disconnect();
      },
      { rootMargin: "700px 0px" },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, [mount]);

  return (
    <div ref={hostRef} className="h-full w-full">
      {mount ? (
        <MockupBoundary
          fallback={<StaticPhone apps={apps} activeId={activeId} />}
        >
          <Suspense
            fallback={<StaticPhone apps={apps} activeId={activeId} loading />}
          >
            <PhoneMockup apps={apps} activeId={activeId} />
          </Suspense>
        </MockupBoundary>
      ) : (
        <StaticPhone apps={apps} activeId={activeId} loading />
      )}
    </div>
  );
};
