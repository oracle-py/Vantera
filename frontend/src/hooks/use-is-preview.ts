import { useEffect, useState } from "react";

import { isPreviewHost } from "@/config/site-helpers";

/** False during server render and on the published site; true in the preview after load. */
export function useIsPreview() {
  const [isPreview, setIsPreview] = useState(false);
  useEffect(() => {
    setIsPreview(isPreviewHost(window.location.hostname));
  }, []);
  return isPreview;
}
