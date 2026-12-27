import { readFile } from "node:fs/promises";
import path from "node:path";

type RenderData = Record<string, unknown>;

export const render = (view: string, data?: RenderData): string => {
  if (!data) {
    return view;
  }

  return view.replace(
    /{{{(\w+)}}}|{{(\w+)}}/g,
    (_v, fragmentKey: string | undefined, variableKey: string | undefined) => {
      const dataValue = data[fragmentKey || variableKey || ""];
      if (dataValue === undefined || dataValue === null) {
        return "";
      }

      if (fragmentKey) {
        return String(dataValue);
      }
      const result = Array.isArray(dataValue)
        ? dataValue.join(", ")
        : String(dataValue);
      return result
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll(`"`, "&quot;")
        .replaceAll("'", "&#39;");
    },
  );
};
export const renderPartial = async (partial: string, data: RenderData) => {
  const file = await readFile(
    path.join(import.meta.dirname, "partials", `${partial}.html`),
    "utf8",
  );

  return render(file, data);
};

const renderLayout = async (content: string, title: string) => {
  const [layout, header, footer] = await Promise.all([
    readFile(path.join(import.meta.dirname, "layouts", `main.html`), "utf8"),
    readFile(path.join(import.meta.dirname, "partials", `header.html`), "utf8"),
    readFile(path.join(import.meta.dirname, "partials", `footer.html`), "utf8"),
  ]);
  return render(layout, { content, header, footer, title });
};

export const renderPage = async (
  page: string,
  title: string,
  data?: RenderData,
): Promise<string> => {
  const file = await readFile(
    path.join(import.meta.dirname, "pages", `${page}.html`),
    "utf8",
  );

  return await renderLayout(render(file, data), title);
};
