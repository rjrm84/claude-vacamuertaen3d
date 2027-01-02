#!/usr/bin/env python3
"""Arma content/tablero.md desde data/tablero.json y data/reels.csv. Sin dependencias."""
import json, csv, datetime as dt, statistics, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
D = json.load(open(R/"data/tablero.json", encoding="utf-8"))
REELS = list(csv.DictReader(open(R/"data/reels.csv", encoding="utf-8")))
M = D["metas"]
day = dt.date.fromisoformat
n = lambda v: f"{v:,.0f}".replace(",", ".")
fd = lambda s: f"{day(s).day}/{day(s).month}"
def txt(x, y, s, a="start", c="--muted", z=11):
    return f'<text x="{x:.0f}" y="{y:.0f}" text-anchor="{a}" style="fill:var({c});font-size:{z}px">{s}</text>'
def line(x1, y1, x2, y2, c="--line", w=1, dash=""):
    return f'<line x1="{x1:.0f}" y1="{y1:.0f}" x2="{x2:.0f}" y2="{y2:.0f}" style="stroke:var({c});stroke-width:{w}" stroke-dasharray="{dash}"/>'
def svg(h, body, label):
    return f'<div style="overflow-x:auto">\n<svg viewBox="0 0 640 {h}" width="100%" style="min-width:420px" role="img" aria-label="{label}">\n{body}\n</svg>\n</div>'

ig = D["seguidores"]["instagram"]
hoy = max(ig); inicio, fin = day("2026-12-16"), day("2027-01-31")

def chart_meta():
    lo, hi = 18000, max(26000, max(ig.values()) + 500)
    X = lambda d: 52 + (d - inicio).days / (fin - inicio).days * 570
    Y = lambda v: 230 - (v - lo) / (hi - lo) * 210
    b = [line(52, Y(v), 622, Y(v)) + txt(46, Y(v) + 4, f"{v//1000}k", "end") for v in range(lo, hi + 1, 2000)]
    for s in ("2026-12-16", "2027-01-01", "2027-01-15", "2027-01-31"):
        b.append(txt(X(day(s)), 248, fd(s), "middle"))
    b.append(line(X(day("2027-01-01")), Y(M["ig_inicio"]), X(fin), Y(M["ig_fin_enero"]), "--teal", 2, "6 4"))
    b.append(txt(X(fin), Y(M["ig_fin_enero"]) - 8, f'meta {n(M["ig_fin_enero"])}', "end", "--teal", 12))
    pts = " ".join(f"{X(day(k)):.1f},{Y(v):.1f}" for k, v in sorted(ig.items()))
    b.append(f'<polyline points="{pts}" style="fill:none;stroke:var(--accent);stroke-width:3"/>')
    b += [f'<circle cx="{X(day(k)):.1f}" cy="{Y(v):.1f}" r="3" style="fill:var(--accent)"><title>{fd(k)}: {n(v)}</title></circle>' for k, v in sorted(ig.items())]
    b.append(txt(X(day(hoy)) + 8, Y(ig[hoy]) + 16, f"hoy {n(ig[hoy])}", "start", "--text", 12))
    return svg(256, "".join(b), "Seguidores de Instagram y meta al 31 de enero")

def deltas(serie):
    k = sorted(serie)
    return [(b, serie[b] - serie[a]) for a, b in zip(k, k[1:]) if (day(b) - day(a)).days == 1]

def chart_dia():
    ds = deltas(ig)[-21:]
    hi = max(max(v for _, v in ds), 150)
    Y = lambda v: 170 - max(v, 0) / hi * 150
    w = 570 / max(len(ds), 1)
    b = []
    for i, (k, v) in enumerate(ds):
        x = 52 + i * w
        c = "--accent" if v >= M["por_dia"] else "--faint"
        b.append(f'<rect x="{x+2:.1f}" y="{Y(v):.1f}" width="{w-4:.1f}" height="{170-Y(v):.1f}" rx="2" style="fill:var({c})"><title>{fd(k)}: +{n(v)}</title></rect>')
        b.append(txt(x + w / 2, Y(v) - 4, str(v), "middle", "--text", 10))
        b.append(txt(x + w / 2, 185, str(day(k).day), "middle", "--muted", 10))
    b.append(line(52, Y(M["por_dia"]), 622, Y(M["por_dia"]), "--teal", 2, "6 4"))
    b.append(txt(46, Y(M["por_dia"]) + 4, str(M["por_dia"]), "end", "--teal"))
    return svg(192, "".join(b), "Seguidores nuevos por día en Instagram")

def ultimo(nombre):
    s = D["seguidores"][nombre]; k = max(s); return k, s[k]

ult = max(r["fecha"] for r in REELS)
def reels_de(c):
    return sorted((r for r in REELS if r["fecha"] == ult and r["cuenta"] == c), key=lambda r: -int(r["vistas"]))

def chart_reels():
    nuestros, otros = reels_de("nosotros")[:6], reels_de("induscore")[:6]
    filas = [(r, "--accent") for r in nuestros] + [(r, "--blue") for r in otros]
    tope = 100000
    b = []
    for i, (r, c) in enumerate(filas):
        y = 8 + i * 22 + (14 if c == "--blue" else 0)
        v = int(r["vistas"]); w = max(min(v / tope, 1) * 370, 2)
        b.append(txt(170, y + 12, f'{r["tema"]} ({fd(r["publicado"])})', "end", "--text", 11))
        b.append(f'<rect x="178" y="{y+2}" width="{w:.1f}" height="14" rx="3" style="fill:var({c})"/>')
        b.append(txt(184 + w, y + 13, n(v) + (" ▸" if v > tope else ""), "start", "--muted", 11))
    return svg(30 + len(filas) * 22, "".join(b), "Vistas de los reels nuestros y de induscoreig")

def med(c):
    v = [int(r["vistas"]) for r in reels_de(c)]
    return (statistics.median(v), len(v)) if v else (0, 0)

mes = hoy[:7]
vmes = [v for v in D["ventas"] if (v["fecha"] or v["mes"])[:7] == mes]
vdic = [v for v in D["ventas"] if (v["fecha"] or v["mes"])[:7] == "2026-12"]
plata = lambda l: "$ " + n(sum(v["monto"] for v in l))
nuevos = ig[hoy] - M["ig_inicio"]
dias = (day(hoy) - day("2027-01-01")).days or 1
ritmo = nuevos / dias
faltan = M["ig_fin_enero"] - ig[hoy]
queda = (fin - day(hoy)).days
kt, vt = ultimo("tiktok"); ky, vy = ultimo("youtube"); ki, vi = ultimo("induscoreig")
mn, qn = med("nosotros"); mo, qo = med("induscore")
estado = lambda ok: "🟢 en meta" if ok else "🔴 abajo"
out = []
p = out.append
p("# Tablero de crecimiento\n")
p(f"Actualizado el **{fd(D['actualizado'])}**. Se actualiza una vez por día.\n")
p("## Cómo vamos\n")
p("| Indicador | Hoy | Meta | Estado |\n|---|---|---|---|")
p(f"| Seguidores de Instagram | {n(ig[hoy])} | {n(M['ig_fin_enero'])} al 31/1 | faltan {n(faltan)}: **{n(faltan/max(queda,1))} por día** |")
p(f"| Nuevos por día desde el 1/1 | {n(ritmo)} | {M['por_dia']} ({M['por_semana']} por semana) | {estado(ritmo >= M['por_dia'])} |")
p(f"| Mediana de vistas de los reels nuevos ({qn}) | {n(mn)} | {n(M['mediana_reels_31_1'])} al 31/1 y {n(M['mediana_reels_31_3'])} al 31/3 | se mide a los 7 días de cada reel |")
p(f"| Ventas de enero | {len(vmes)} · {plata(vmes)} | {M['ventas_enero']} ventas (propuesta) | {estado(len(vmes) >= M['ventas_enero']*day(hoy).day/31)} |")
sem = D["web"]["semanas"][-1]; vis = sum(sem["paginas"].values())
et = lambda w: w.get("etiqueta") or f"7 días al {fd(w['hasta'])}"
p(f"| Visitas a las páginas de venta ({et(sem)}) | {n(vis)} | se fija con la primera semana completa (11/1) | todavía sin comparación |\n")
p("## Seguidores de Instagram contra la meta\n\nLínea llena: lo real. Línea cortada: el camino a la meta de enero.\n")
p(chart_meta() + "\n")
p("## Seguidores nuevos por día (Instagram)\n\nEn color, los días que llegaron a la meta de 100. El último día puede estar incompleto.\n")
p(chart_dia() + "\n")
p("## Todas las redes\n")
p("| Red | Seguidores | Dato del | Nota |\n|---|---|---|---|")
p(f"| Instagram | {n(ig[hoy])} | {fd(hoy)} | exacto, por día |")
p(f"| TikTok | {n(vt)} | {fd(kt)} | la red lo muestra redondeado |")
p(f"| YouTube | {n(vy)} | {fd(ky)} | exacto, por día |")
p(f"| **Total** | **{n(ig[hoy]+vt+vy)}** | | |")
p("| Facebook y WhatsApp | sin medición automática | | Facebook es un perfil personal |\n")
p("## Reels contra la competencia\n")
p(f"Vistas al {fd(ult)}, reels recientes. Naranja: nosotros. Azul: @induscoreig. Escala hasta 100.000; la flecha ▸ marca los que se salen.\n")
p(chart_reels() + "\n")
p("| | Nosotros | @induscoreig |\n|---|---|---|")
p(f"| Seguidores | {n(ig[hoy])} | {n(vi)} ({fd(ki)}) |")
p(f"| Mediana de vistas de los reels medidos | {n(mn)} ({qn} reels) | {n(mo)} ({qo} reels) |\n")
p("Ojo al comparar: los reels tienen distinta antigüedad. La comparación justa es a los 7 días de publicado.\n")
p("## Ventas\n")
p("| Mes | Ventas | Total | Cursos |\n|---|---|---|---|")
for clave, nom in (("2027-01", "Enero 2027"), ("2026-12", "Diciembre 2026")):
    l = [v for v in D["ventas"] if (v["fecha"] or v["mes"])[:7] == clave]
    p(f"| {nom} | {len(l)} | {plata(l)} | {sum(1 for v in l if v.get('curso'))} |")
p("\n| Fecha | Producto | Monto |\n|---|---|---|")
for v in sorted(D["ventas"], key=lambda v: v["fecha"] or v["mes"], reverse=True):
    p(f"| {fd(v['fecha']) if v['fecha'] else 'diciembre'} | {v['producto']} | $ {n(v['monto'])} |")
p(f"\nVentas revisadas hasta el {fd(D['ventas_controladas_hasta'])}.\n")
p("## Visitas a la web\n")
p("Cuenta solo las páginas que venden (no la portada ni todo el sitio). Una visita es una pestaña que abrió la página. El contador arrancó el 29/12 a la tarde, así que la primera semana completa es la del 4 al 10/1. Se actualiza los lunes.\n")
p("Como referencia, el sitio entero tuvo unas 15.800 vistas de página en los 30 días al 29/12 (Cloudflare, estimado por muestra). Mide otra cosa: no se compara con la tabla.\n")
p("| Página | " + " | ".join(et(w) for w in D["web"]["semanas"][-4:]) + " |")
p("|---|" + "---|" * len(D["web"]["semanas"][-4:]))
for pag in sorted(sem["paginas"], key=lambda k: -sem["paginas"][k]):
    p(f"| {pag} | " + " | ".join(str(w["paginas"].get(pag, 0)) for w in D["web"]["semanas"][-4:]) + " |")
p("| **Total** | " + " | ".join(str(sum(w["paginas"].values())) for w in D["web"]["semanas"][-4:]) + " |\n")
p("## Play Store\n")
p(D["play"]["dato"] + "\n")
p("## Qué decidir con esto\n")
p("- Si una semana suma menos de 700 seguidores, se cambia la forma de los reels de la semana siguiente.\n- Un reel con 50.000 vistas o más a los 7 días tiene segunda parte en la semana.\n- Si los primeros 5 reels nuevos no pasan las 10.000 vistas, se frena y se cambia el formato.")
(R/"content/tablero.md").write_text("\n".join(out) + "\n", encoding="utf-8")
print("ok", n(ritmo), faltan, mn, mo)
