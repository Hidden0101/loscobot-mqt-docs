// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://mqt.loscobot.eu',
  trailingSlash: 'always',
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
            { label: 'Overview', link: '/' },
            { label: 'Link format', link: '/link-format/' },
            { label: 'Sites', link: '/sites/' },
            { label: 'Adding it to Discord', link: '/discord/' },
            { label: 'What the member sees', link: '/member/' },
            { label: 'Troubleshooting', link: '/troubleshooting/' },
          ],
        },
      ],
    }),
  ],
});
