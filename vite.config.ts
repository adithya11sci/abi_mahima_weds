import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Link-preview photo (WhatsApp, Instagram, etc.): the couple portrait CDJ00080 from Google Drive. */
const PREVIEW_IMAGE = 'https://lh3.googleusercontent.com/d/1u-s_AM5b6RNDrNiyX3oyKB_yyocaWNit=w1200';

/**
 * Social crawlers need absolute URLs. The preview image is always injected; og:url and canonical
 * are added only when VITE_SITE_URL is set (e.g. https://abi-mahima-weds.vercel.app).
 */
function socialMeta(siteUrl: string | undefined): Plugin {
  return {
    name: 'social-meta',
    transformIndexHtml() {
      const tags: HtmlTagDescriptor[] = [
        { tag: 'meta', attrs: { property: 'og:image', content: PREVIEW_IMAGE }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:image', content: PREVIEW_IMAGE }, injectTo: 'head' },
      ];
      if (siteUrl) {
        const base = siteUrl.replace(/\/$/, '');
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: `${base}/` }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: `${base}/` }, injectTo: 'head' },
        );
      }
      return tags;
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), socialMeta(env.VITE_SITE_URL)],
    build: {
      target: 'es2019',
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom'],
            motion: ['framer-motion'],
            supabase: ['@supabase/supabase-js'],
          },
        },
      },
    },
  };
});
