import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TRON Loader — гонки на светоциклах во время загрузки" },
      {
        name: "description",
        content:
          "Мини-игра на время загрузки: гонка на светоциклах вокруг прогресс-бара в стиле TRON. Управление стрелками влево и вправо.",
      },
      { property: "og:title", content: "TRON Loader — гонки на светоциклах" },
      {
        property: "og:description",
        content:
          "Продержись на светоцикле вокруг прогресс-бара, пока загрузка не дойдёт до 100%.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="h-screen w-screen overflow-hidden bg-background">
      <h1 className="sr-only">TRON Loader — мини-игра на время загрузки</h1>
      <iframe
        src="/tron-loader.html"
        title="TRON Loader — гонки на светоциклах вокруг прогресс-бара"
        className="h-full w-full border-0"
      />
    </main>
  );
}
