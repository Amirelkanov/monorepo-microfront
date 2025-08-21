import path from "path";
import webpack from "webpack";
import { BuildMode, BuildPaths, BuildPlatform, buildWebpack } from "@packages/build-config";
import packageJson from './package.json'

interface EnvVariables {
    platform?: BuildPlatform;
    mode?: BuildMode;
    port?: number;
    analyzer?: boolean;
    ADMIN_REMOTE_URL?: string;
    SHOP_REMOTE_URL?: string;
}

export default (env: EnvVariables) => {
    const paths: BuildPaths = {
        entry: path.resolve(__dirname, 'src', 'index.tsx'),
        html: path.resolve(__dirname, 'public', 'index.html'),
        output: path.resolve(__dirname, 'build'),
        src: path.resolve(__dirname, 'src'),
        public: path.resolve(__dirname, 'public'),
    }

    const SHOP_REMOTE_URL = env.SHOP_REMOTE_URL ?? 'http://localhost:3001';
    const ADMIN_REMOTE_URL = env.ADMIN_REMOTE_URL ?? 'http://localhost:3002';

    const config: webpack.Configuration = buildWebpack({
        port: env.port ?? 3000,
        mode: env.mode ?? 'development',
        paths: paths,
        analyzer: env.analyzer,
        platform: env.platform ?? 'desktop',
    });

    config.plugins.push(new webpack.container.ModuleFederationPlugin({
        name: 'host',
        filename: 'remoteEntry.js',

        remotes: {
            // Вот тут мы и указываем путь до тех filename, которые мы указывали в самих сервисах
            // (ну еще не забыть про url, на которых крутятся сервисы)
            admin: `admin@${ADMIN_REMOTE_URL}/remoteEntry.js`,
            shop: `shop@${SHOP_REMOTE_URL}/remoteEntry.js`,
        },

        shared: {
            ...packageJson.dependencies,
            react: {
                eager: true,
                requiredVersion: packageJson.dependencies['react'],
            },
            'react-dom': {
                eager: true,
                requiredVersion: packageJson.dependencies['react-dom'],
            },
            'react-router-dom': {
                eager: true,
                requiredVersion: packageJson.dependencies['react-router-dom'],
            },
        }
    }));

    return config;
};