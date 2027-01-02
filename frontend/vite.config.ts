import { defineConfig, loadEnv, type ProxyOptions } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath, URL } from 'node:url';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const rootEnvDir = path.resolve(import.meta.dirname, '..');
  const env = loadEnv(mode, rootEnvDir, '');
  const apiProxyTarget = process.env.API_PROXY_TARGET || env.API_PROXY_TARGET || 'https://teeszone.in';
  const isHttpsTarget = apiProxyTarget.startsWith('https://');

  const sharedProxyOptions: ProxyOptions = {
    target: apiProxyTarget,
    changeOrigin: true,
    secure: isHttpsTarget,
    cookieDomainRewrite: '',
    configure: (proxy) => {
      proxy.on('proxyRes', (proxyRes, req) => {
        const setCookie = proxyRes.headers['set-cookie'];
        const isLocalHttp = !('encrypted' in req.socket && req.socket.encrypted);
        if (setCookie && isLocalHttp) {
          proxyRes.headers['set-cookie'] = setCookie.map((cookie) =>
            cookie.replace(/;\s*secure/gi, '')
          );
        }
      });
    },
  };

  return {
    envDir: rootEnvDir,
    plugins: [react()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      proxy: {
        '/api': sharedProxyOptions,
        '/uploads': sharedProxyOptions,
      },
    },
  };
});
