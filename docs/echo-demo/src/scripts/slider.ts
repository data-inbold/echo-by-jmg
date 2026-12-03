// Sliders. A [data-slider] holds a row that swipes ([data-slider-track], a snap-row) and its controls:
//   [data-slider-prev] / [data-slider-next]   buttons, any number (a pager under the row, arrows in a title row)
//   [data-slider-current] / [data-slider-total] the count, "1/4"
//   [data-slider-nav]                          a pager, hidden when every card fits (nothing to page through)
//   [data-slider-dots]                         a list that follows the page: aria-current="true" on its current child
//                                              (dots; the hero's names, stacked; the product thumbnails, which also
//                                              scroll to keep the current one in view)
//   [data-slider-to="2"]                       a button that slides to that card (a product thumbnail)
// A page is as many cards as fit in view. The arrows scroll a page; swiping still works; the count follows the scroll.
// Loaded once by src/layouts/Base.astro.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

for (const slider of document.querySelectorAll<HTMLElement>("[data-slider]")) {
  const track = slider.querySelector<HTMLElement>("[data-slider-track]");
  if (!track) continue;
  const all = <T extends HTMLElement>(selector: string) => [
    ...slider.querySelectorAll<T>(selector),
  ];
  const prev = all<HTMLButtonElement>("[data-slider-prev]");
  const next = all<HTMLButtonElement>("[data-slider-next]");
  const current = all("[data-slider-current]");
  const total = all("[data-slider-total]");
  const navs = all("[data-slider-nav]");
  const lists = all("[data-slider-dots]");
  const jumps = all<HTMLButtonElement>("[data-slider-to]");

  // One card and its gap, how many fit in view, how far a page scrolls, how many pages
  const measure = () => {
    const cards = [...track.children] as HTMLElement[];
    const style = getComputedStyle(track);
    const gap = parseFloat(style.columnGap) || 0;
    const card = (cards[0]?.offsetWidth ?? 0) + gap;
    const view =
      track.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) + gap;
    const perPage = Math.max(1, Math.floor(view / card + 0.01));
    const max = track.scrollWidth - track.clientWidth;
    const pages = max > 1 ? Math.ceil(cards.length / perPage) : 1;
    return { card, step: perPage * card, max, pages };
  };

  // The page in view: the last one once the row can't scroll further (its last page may be part full)
  const pageOf = ({ step, max, pages }: ReturnType<typeof measure>) =>
    track.scrollLeft >= max - 2 ? pages : Math.min(pages, Math.round(track.scrollLeft / step) + 1);

  const update = () => {
    const m = measure();
    const { max, pages } = m;
    const atEnd = track.scrollLeft >= max - 2;
    const page = pageOf(m);
    for (const el of current) el.textContent = String(page);
    for (const el of total) el.textContent = String(pages);
    for (const el of navs) el.hidden = pages < 2;
    for (const button of prev) button.disabled = track.scrollLeft <= 2;
    for (const button of next) button.disabled = atEnd;
    for (const list of lists) {
      const items = [...list.children] as HTMLElement[];
      items.forEach((el, i) => el.setAttribute("aria-current", String(i === page - 1)));
      // a list that scrolls (the thumbnail row) keeps the current one in view
      const now = items[page - 1];
      if (now && list.scrollWidth > list.clientWidth) {
        list.scrollTo({
          left: now.offsetLeft - (list.clientWidth - now.offsetWidth) / 2,
          behavior: reduceMotion.matches ? "auto" : "smooth",
        });
      }
    }
  };

  // Go to the start of the page before or after the one in view
  const go = (direction: number) => {
    const m = measure();
    const target = (pageOf(m) - 1 + direction) * m.step;
    track.scrollTo({
      left: Math.max(0, Math.min(m.max, target)),
      behavior: reduceMotion.matches ? "auto" : "smooth",
    });
  };
  for (const button of prev) button.addEventListener("click", () => go(-1));
  for (const button of jumps) {
    button.addEventListener("click", () => {
      const m = measure();
      track.scrollTo({
        left: Math.min(m.max, Number(button.dataset.sliderTo) * m.card),
        behavior: reduceMotion.matches ? "auto" : "smooth",
      });
    });
  }
  for (const button of next) button.addEventListener("click", () => go(1));

  let frame = 0;
  track.addEventListener(
    "scroll",
    () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    },
    { passive: true },
  );
  new ResizeObserver(update).observe(track);
  update();
}
