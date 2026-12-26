const load = (src: string) =>
  new Promise<HTMLImageElement>((ok, fail) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = fail;
    img.src = src;
  });

export async function makePoster(title: string, top: { name: string; score: number | null; total: number }[]) {
  const [logo, avatar] = await Promise.all([load("/logo.webp"), load("/avatar/excited.png")]);
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1350;
  const x = c.getContext("2d")!;
  const bg = x.createLinearGradient(0, 0, 1080, 1350);
  bg.addColorStop(0, "#020617");
  bg.addColorStop(1, "#064e3b");
  x.fillStyle = bg;
  x.fillRect(0, 0, 1080, 1350);
  x.strokeStyle = "#fbbf24";
  x.lineWidth = 8;
  x.strokeRect(24, 24, 1032, 1302);

  const fit = (img: HTMLImageElement, left: number, top: number, w: number, h: number) => {
    const s = Math.min(w / img.width, h / img.height);
    x.drawImage(img, left + (w - img.width * s) / 2, top + (h - img.height * s) / 2, img.width * s, img.height * s);
  };
  fit(logo, 60, 60, 190, 190);
  fit(avatar, 770, 45, 260, 330);

  const text = (t: string, left: number, y: number, size: number, color: string, max: number, align: CanvasTextAlign = "left") => {
    x.font = `800 ${size}px system-ui, sans-serif`;
    x.fillStyle = color;
    x.textAlign = align;
    x.fillText(t, left, y, max);
  };
  text("CONGRATULATIONS!", 60, 330, 64, "#fbbf24", 700);
  text(`Top ${top.length}: ${title}`, 60, 392, 36, "#ffffff", 720);

  top.forEach((p, i) => {
    const y = 430 + i * 82;
    x.fillStyle = i < 3 ? "rgba(251,191,36,0.22)" : "rgba(255,255,255,0.08)";
    x.fillRect(60, y, 960, 70);
    text(`${i + 1}`, 110, y + 48, 38, "#fbbf24", 60, "center");
    text(p.name, 170, y + 48, 38, "#ffffff", 660);
    text(`${p.score}/${p.total}`, 990, y + 48, 38, "#6ee7b7", 140, "right");
  });
  text("AJ ACADEMY", 540, 1295, 36, "#fbbf24", 900, "center");

  const blob = await new Promise<Blob>((ok, fail) => c.toBlob((b) => (b ? ok(b) : fail()), "image/png"));
  return new File([blob], "aj-academy-top-10.png", { type: "image/png" });
}
