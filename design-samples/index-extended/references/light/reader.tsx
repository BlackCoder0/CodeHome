import { createRoot } from "react-dom/client";
import { MorsLightCanvas, type ReadPage } from "./MorsLightCanvas";

export function mountLamp(host: HTMLElement, page: ReadPage) {
  const root = createRoot(host);
  const update = (current: ReadPage) => root.render(<MorsLightCanvas page={current} />);
  update(page);
  return { update, dispose: () => root.unmount() };
}
