#!/usr/bin/env python3
"""Testes estruturais do portfólio (só biblioteca padrão): python3 scripts/testar-site.py

- as saídas publicadas estão em dia com src/ (scripts/build.py --check);
- cada página PT tem a gêmea EN com os mesmos ids, landmarks, headings e links;
- PT e EN não têm restos de data-en*, têm lang/canonical/hreflang corretos e caminhos que resolvem;
- um h1 por página, headings sem pulo de nível, sem Claude/Codex fora do projeto Orchestrator;
- o alternador de idioma é um link comum (funciona sem JavaScript);
- sitemap, robots e 404 existem; todo link interno (incluindo âncoras) resolve.
"""
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
falhas = []
CASOS = ("f5", "iaprovale", "orquestrador")
PARES = [("index.html", "en/index.html")] + [(f"casos/{c}/index.html", f"en/cases/{c}/index.html") for c in CASOS] + [
    ("whatsapp-lite/index.html", "en/whatsapp-lite/index.html"), ("featherbox/index.html", "en/featherbox/index.html")]
URL_PT = {"index.html": "", **{f"casos/{c}/index.html": f"casos/{c}/" for c in CASOS}, "whatsapp-lite/index.html": "whatsapp-lite/",
          "featherbox/index.html": "featherbox/"}
URL_EN = {"en/index.html": "en/", **{f"en/cases/{c}/index.html": f"en/cases/{c}/" for c in CASOS}, "en/whatsapp-lite/index.html": "en/whatsapp-lite/",
          "en/featherbox/index.html": "en/featherbox/"}
INSTALADOR = "https://github.com/JonasaAugusto/wppcleanoptmized/releases/latest/download/WhatsApp-Lite-Setup.exe"
INSTALADOR_FB = "https://github.com/JonasaAugusto/multitool/releases/latest/download/Featherbox-Setup.exe"


def checa(ok, msg):
    if not ok:
        falhas.append(msg)
    print(("ok    " if ok else "FALHA ") + msg)


class Mapa(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.heads, self.landmarks, self.links, self.srcs, self.dialogs = [], [], [], [], [], []
        self.attrs_en = 0
        self.form = 0
        self.lang = None
        self.lang_btn = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.lang = a.get("lang")
        if a.get("id"):
            self.ids.append(a["id"])
        if a.get("id") == "lang-btn":
            self.lang_btn = a.get("href")
        if any(k.startswith("data-en") for k in a):
            self.attrs_en += 1
        if tag in ("h1", "h2", "h3", "h4"):
            self.heads.append(int(tag[1]))
        if tag in ("main", "nav", "header", "footer"):
            self.landmarks.append(tag)
        if tag == "dialog":
            self.dialogs.append(a.get("id"))
        if tag == "form":
            self.form += 1
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])
        for k in ("src", "href"):
            if tag in ("link", "script", "img") and a.get(k):
                self.srcs.append(a[k])


def ler(p):
    return (RAIZ / p).read_text(encoding="utf-8")


def mapa(p):
    m = Mapa()
    m.feed(ler(p))
    return m


build = subprocess.run([sys.executable, str(RAIZ / "scripts/build.py"), "--check"], capture_output=True, text=True)
checa(build.returncode == 0, "saídas em dia com src/ " + (build.stderr.strip() or build.stdout.strip()))
for extra in ("sitemap.xml", "robots.txt", "404.html"):
    checa((RAIZ / extra).exists(), f"{extra} existe")

orq_re = [r'<article id="proj-orquestrador".*?</article>',
          r'<li>\s*<a class="pcard" href="#proj-orquestrador">.*?</li>',
          r'<script.*?</script>']

for ppt, pen in PARES:
    pt, en = mapa(ppt), mapa(pen)
    n = f"[{ppt}]"
    checa(pt.ids == en.ids, f"{n} PT e EN têm os mesmos ids, na mesma ordem")
    checa(pt.heads == en.heads, f"{n} mesma sequência de headings")
    checa(pt.landmarks == en.landmarks, f"{n} mesmos landmarks")
    checa(pt.dialogs == en.dialogs, f"{n} mesmos diálogos")
    checa(pt.form == en.form == 0, f"{n} sem formulário")
    checa(len(pt.links) == len(en.links), f"{n} mesmo número de links")
    checa(pt.attrs_en == 0 and en.attrs_en == 0, f"{n} sem atributos data-en* sobrando")
    checa(pt.lang == "pt-BR" and en.lang == "en", f"{n} html lang pt-BR / en")
    for nome, m in (("PT", pt), ("EN", en)):
        checa(m.heads.count(1) == 1, f"{n} {nome}: um único h1")
        pulos = [(a, b) for a, b in zip(m.heads, m.heads[1:]) if b - a > 1]
        checa(not pulos, f"{n} {nome}: headings sem pulo de nível {pulos[:3]}")
    tpt, ten = ler(ppt), ler(pen)
    cpt, cen = "https://jonasaaugusto.github.io/" + URL_PT[ppt], "https://jonasaaugusto.github.io/" + URL_EN[pen]
    checa(f'rel="canonical" href="{cpt}"' in tpt, f"{n} PT: canonical {cpt}")
    checa(f'rel="canonical" href="{cen}"' in ten, f"{n} EN: canonical {cen}")
    for h in ('hreflang="pt-BR"', 'hreflang="en"', 'hreflang="x-default"'):
        checa(h in tpt and h in ten, f"{n} hreflang {h}")
    checa(pt.lang_btn is not None and en.lang_btn is not None, f"{n} alternador de idioma é um link (sem JS)")
    # caminhos relativos resolvem a partir da pasta de cada saída; âncoras existem na página de destino
    for pasta, m in ((Path(ppt).parent, pt), (Path(pen).parent, en)):
        quebrados = []
        for ref in m.srcs + m.links:
            base = ref.split("#")[0].split("?")[0]
            if not base or re.match(r"^([a-z][a-z0-9+.-]*:|//)", base, re.I):
                continue
            alvo = (RAIZ / pasta / base).resolve() if not base.startswith("/") else (RAIZ / base.lstrip("/")).resolve()
            if alvo.is_dir():
                alvo = alvo / "index.html"
            if not alvo.exists():
                quebrados.append(ref)
            elif "#" in ref and alvo.suffix == ".html":
                frag = ref.split("#", 1)[1]
                if frag and f'id="{frag}"' not in alvo.read_text(encoding="utf-8"):
                    quebrados.append(ref)
        checa(not quebrados, f"{n} {pasta.as_posix()}: links e âncoras internos existem {quebrados[:5]}")
    # nomes de ferramentas: só dentro do projeto Orchestrator
    if "orquestrador" not in ppt:
        for nome, txt in (("PT", tpt), ("EN", ten)):
            corpo = txt
            for r in orq_re:
                corpo = re.sub(r, "", corpo, flags=re.S)
            corpo = re.sub(r'<link[^>]*>|<meta[^>]*>', "", corpo)
            if "iaprovale" not in ppt:
                corpo = corpo.replace("Claude Code", "")  # permitido: stack e orquestração de desenvolvimento (F5)
            checa(not re.search(r"claude|codex|anthropic", corpo, re.I), f"{n} {nome}: Claude/Codex só dentro do projeto Orchestrator")

for cv in ("cv.html", "cv.en.html"):
    checa(not re.search(r"claude|codex|anthropic", ler(cv), re.I), f"{cv} sem Claude/Codex")
    checa(not re.search(r"\bCEO\b", ler(cv)), f"{cv} sem o título 'CEO'")
# WhatsApp Lite: o botão baixa direto do link fixo; o card abre a página em nova aba; sem "assinatura" no texto
for p in ("whatsapp-lite/index.html", "en/whatsapp-lite/index.html"):
    txt = ler(p)
    checa(re.search(r'<a class="btn" id="wl-download" data-dl href="' + re.escape(INSTALADOR) + '"', txt) is not None,
          f"[{p}] botão principal aponta para o link fixo do instalador")
    checa(not re.search(r"assinatura|assinad|assinar|signed|signature", txt, re.I), f"[{p}] sem 'assinatura' no texto")
for p, alvo in (("index.html", "whatsapp-lite/"), ("en/index.html", "whatsapp-lite/")):
    checa(re.search(r'<a class="pcard-go" href="' + re.escape(alvo) + r'" target="_blank" rel="noopener"', ler(p)) is not None,
          f"[{p}] card do WhatsApp Lite abre a página de download em nova aba")
    # Projetos: WhatsApp Lite no lugar da F5 (a F5 fica na Experiência e em casos/f5/)
    proj = re.search(r'<section id="projetos".*?</section>', ler(p), re.S).group(0)
    checa(re.search(r'<article id="proj-wpplite" class="proj"', proj) is not None, f"[{p}] Projetos tem o artigo do WhatsApp Lite")
    checa(re.search(r'<a class="btn sm" href="' + re.escape(alvo) + r'"><span[^>]*>[^<]*</span><svg class="arrow" aria-hidden="true"><use href="#i-right"/>', proj) is not None,
          f"[{p}] artigo do WhatsApp Lite abre a página de download na mesma aba, como o 'Estudo de caso' dos outros")
    checa(re.search(r'<a class="pcard-code" href="#proj-wpplite">', ler(p)) is not None,
          f"[{p}] card do WhatsApp Lite em destaque leva ao artigo em Projetos")
    art = re.search(r'<article id="proj-wpplite".*?</article>', proj, re.S).group(0)
    checa(not re.search(r"resposta a áudio|replying to an audio", art), f"[{p}] bug do desfoque descrito como resposta que É áudio/figurinha/mídia")
    checa('id="proj-f5"' not in ler(p) and '#proj-f5' not in ler(p), f"[{p}] sem artigo nem link para #proj-f5")
# Featherbox: mesma página de download, e o artigo menor em Projetos, abaixo do WhatsApp Lite
for p in ("featherbox/index.html", "en/featherbox/index.html"):
    txt = ler(p)
    checa(re.search(r'<a class="btn" id="wl-download" data-dl href="' + re.escape(INSTALADOR_FB) + '"', txt) is not None,
          f"[{p}] botão principal aponta para o link fixo do instalador")
    checa(not re.search(r"assinatura|assinad|assinar|signed|signature", re.sub(r"confere a assinatura|checks its signature", "", txt), re.I),
          f"[{p}] 'assinatura' só na conferência da atualização")
    checa("CONFERIR" not in txt, f"[{p}] sem trecho marcado para conferir")
    checa(not re.search(r"whatsapp|wppclean", re.sub(r"<style>.*?</style>", "", txt, flags=re.S), re.I), f"[{p}] sem resto da página do WhatsApp Lite")
    checa("Windows 11, 64" in txt and "Windows 10" not in txt, f"[{p}] só Windows 11")
for p in ("index.html", "en/index.html"):
    outros = re.search(r'<details class="others".*?</details>', ler(p), re.S).group(0)
    n = len(re.findall(r"<h3", outros))
    checa(re.search(rf'<span class="others-c">{n} (projetos|projects)</span>', outros) is not None, f"[{p}] contador de Outros projetos bate com a lista ({n})")
    checa("Featherbox" not in outros, f"[{p}] Featherbox fora da lista recolhida")
    fb = re.search(r'</article>\s*<article id="proj-featherbox" class="proj proj-sm".*?</article>\s*<details class="others"', ler(p), re.S)
    checa(fb is not None and ler(p).index('id="proj-wpplite"') < fb.start()
          and '<img class="proj-sm-img" src=' in fb.group(0)
          and '<a class="btn sm" href="featherbox/">' in fb.group(0)
          and '<a class="btn sm ghost" href="https://github.com/JonasaAugusto/multitool"' in fb.group(0),
          f"[{p}] Featherbox abaixo do WhatsApp Lite, com imagem, Baixar para Windows e Código no GitHub")
site = ler("index.html") + ler("en/index.html")
checa(not re.search(r"\bCEO\b|vibe coding", site), "site sem 'CEO' nem 'vibe coding'")
sys.exit(1 if falhas else 0)
