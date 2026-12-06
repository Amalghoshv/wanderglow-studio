import { renderToString } from "react-dom/server";
import { RouterProvider, createMemoryHistory } from "@tanstack/react-router";
import { getRouter } from "./router";

export interface PrerenderResult {
  html: string;
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
}

export async function render(url: string): Promise<PrerenderResult> {
  const history = createMemoryHistory({ initialEntries: [url] });
  const router = getRouter(history);
  await router.load();

  const html = renderToString(<RouterProvider router={router} />);

  const result: PrerenderResult = { html };
  const matches = [...router.state.matches].reverse();

  for (const match of matches) {
    const route = router.routesById[match.routeId as keyof typeof router.routesById] as
      | { options?: { head?: () => { meta?: Array<Record<string, string>> } } }
      | undefined;
    const head = route?.options?.head?.();
    if (head?.meta) {
      for (const m of head.meta) {
        if (m.title && !result.title) result.title = m.title;
        if (m.name === "description" && m.content && !result.description) {
          result.description = m.content;
        }
        if (m.property === "og:title" && m.content && !result.ogTitle) {
          result.ogTitle = m.content;
        }
        if (m.property === "og:description" && m.content && !result.ogDescription) {
          result.ogDescription = m.content;
        }
      }
      break;
    }
  }

  return result;
}
