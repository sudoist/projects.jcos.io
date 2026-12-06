# projects.jcos.io

Personal software portfolio built with Next.js, Tailwind CSS and Contentlayer, deployed on Netlify.

## Local development

```sh
git clone https://github.com/sudoist/projects.jcos.io.git
cd projects.jcos.io
pnpm install
pnpm dev
```

Run `pnpm build` to verify the production build. Project entries live in `content/projects`; featured project slugs are configured in `app/page.tsx`.

Optional Beam Analytics tracking is enabled only when `NEXT_PUBLIC_BEAM_TOKEN` is configured.

## Credits

Adapted from [chronark.com](https://github.com/chronark/chronark.com) by Andreas Thomas under the MIT license. See [LICENSE](LICENSE).

[Tech stack logos](https://www.figma.com/community/file/1213384738077626702).
