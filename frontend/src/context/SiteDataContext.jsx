import { createContext, useContext, useEffect, useState } from "react";
import defaultData from "../data/siteData";
import { fetchSiteContent } from "../api/client";

const SiteDataContext = createContext(defaultData);

/**
 * Provides all site content to the app.
 * - Renders instantly with the bundled default data.
 * - If VITE_API_URL is configured, fetches live content from Django
 *   (GET /api/site-content/) and swaps it in. Any section missing from
 *   the API response falls back to the default data.
 */
export function SiteDataProvider({ children }) {
  const [data, setData] = useState(defaultData);

  useEffect(() => {
    let cancelled = false;
    fetchSiteContent()
      .then((live) => {
        if (!cancelled && live) setData({ ...defaultData, ...live });
      })
      .catch(() => {
        /* keep default data when API is unreachable */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return <SiteDataContext.Provider value={data}>{children}</SiteDataContext.Provider>;
}

export const useSiteData = () => useContext(SiteDataContext);
export const useSettings = () => useContext(SiteDataContext).settings;
