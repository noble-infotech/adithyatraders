import { useEffect, useState } from "react";
import { useSettings } from "../../context/SiteDataContext";

/** Short intro screen: logo reveal + loading bar, then slides up (first visit only). */
export default function Preloader() {
  const s = useSettings();
  const [state, setState] = useState(() => (sessionStorageGet("adh_loaded") ? "done" : "loading"));

  useEffect(() => {
    if (state !== "loading") return;
    const t1 = setTimeout(() => setState("leaving"), 1300);
    const t2 = setTimeout(() => {
      setState("done");
      sessionStorageSet("adh_loaded", "1");
    }, 2100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [state]);

  if (state === "done") return null;
  return (
    <div className={`preloader ${state === "leaving" ? "is-leaving" : ""}`} aria-hidden="true">
      <div className="preloader__box">
        <img src={s.logo} alt="" className="preloader__logo" />
        <div className="preloader__bar">
          <span />
        </div>
      </div>
    </div>
  );
}

function sessionStorageGet(k) {
  try {
    return window.sessionStorage.getItem(k);
  } catch {
    return null;
  }
}
function sessionStorageSet(k, v) {
  try {
    window.sessionStorage.setItem(k, v);
  } catch {
    /* ignore */
  }
}
