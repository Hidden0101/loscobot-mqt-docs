// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://mqt.loscobot.eu',
  trailingSlash: 'always',
  // pages of the first version
  redirects: { '/link-format/': '/', '/sites/': '/#sites' },
  integrations: [
    starlight({
      title: 'LoscoBot MQT',
      description: 'How to put LoscoBot MQT links in the restock pings of your Discord monitors.',
      customCss: ['./src/styles/custom.css'],
      // dark first: the theme is dark unless the visitor picks Light in the theme menu
      components: { ThemeProvider: './src/components/ThemeProvider.astro' },
      sidebar: [
        {
          label: 'MQT links',
          items: [
            { label: 'Link format', link: '/' },
            { label: 'Sites', link: '/#sites' },
          ],
        },
      ],
    }),
  ],
});
