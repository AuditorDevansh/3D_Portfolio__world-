# The Field Line · Devansh Mishra

A small railway tour through work in Salesforce automation and offline-first web development. The train connects the overview to the Salesforce Lab, Ground Truth and Trailhead stations. The case studies also work as a regular page: no tour, mouse, or WebGL required.

## Run locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. To check the production build, use `npm run build` and `npm start`.

## How the tour works

- Start and move between stops with the labeled controls, or use Left/Right while focus is in the step navigation.
- **Static view** replaces WebGL with an illustrated map. Systems that prefer reduced motion switch stops without camera travel. No WebGL falls back to the illustrated map automatically.
- Read both case studies directly below the tour. The healthcare example is a synthetic training demo, not a production deployment.

Next.js, React, TypeScript, Three.js and CSS. The scene is original procedural geometry; no third-party 3D models, runtimes or asset servers are needed.

The journey-first approach was inspired by [Bruno’s CDG Express experience](https://www.bruno.co/hello-paris). The site’s scenery, name, copy and interface are original.

[GitHub profile](https://github.com/AuditorDevansh) · [License](LICENSE)
