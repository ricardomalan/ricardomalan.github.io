# Ricardo Malan — Portfolio

Uma carreira contada em **temporadas**, através do **multiverso**.

- **Temporadas**: cada empresa é uma temporada numa timeline horizontal guiada pelo scroll; um skatista dá kickflip em cada obstáculo.
- **Multiverso**: botão flutuante troca o site inteiro entre 3 universos (Mangá · Neon · Street) com transição de portal/glitch. A escolha fica salva.
- **Terminal escondido**: aperte `~` (ou o Konami code ↑↑↓↓←→←→BA). Tente `help`.

## Stack

Next.js 16 (App Router, `output: "export"`) · TypeScript · Tailwind CSS v4 · Motion

## Rodando

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera o site estático em ./out
```

## Editando conteúdo

Todo o conteúdo do CV fica em [`src/data/profile.ts`](src/data/profile.ts) (temporadas, poderes, formação, contato).
Os universos ficam em [`src/data/universes.ts`](src/data/universes.ts) + tokens em [`src/app/globals.css`](src/app/globals.css).

## Deploy no GitHub Pages

O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publica a cada push na `main`.

1. Crie o repositório:
   - **`ricardomalan.github.io`** → site em `https://ricardomalan.github.io` (recomendado), **ou**
   - **`portfolio`** → site em `https://ricardomalan.github.io/portfolio`. Nesse caso, em *Settings → Secrets and variables → Actions → Variables*, crie `BASE_PATH` = `/portfolio`.
2. Em *Settings → Pages → Build and deployment*, selecione **Source: GitHub Actions**.
3. `git push` na `main`.
