import path from "path";
import webpack from "webpack";
import { BuildMode, BuildPaths, BuildPlatform, buildWebpack } from "@packages/build-config";
import packageJson from './package.json';

interface EnvVariables {
    platform?: BuildPlatform;
    mode?: BuildMode;
    port?: number;
    analyzer?: boolean;
}

export default (env: EnvVariables) => {
    const paths: BuildPaths = {
        entry: path.resolve(__dirname, 'src', 'index.tsx'),
        html: path.resolve(__dirname, 'public', 'index.html'),
        output: path.resolve(__dirname, 'build'),
        src: path.resolve(__dirname, 'src'),
        public: path.resolve(__dirname, 'public'),
    }

    const config: webpack.Configuration = buildWebpack({
        port: env.port ?? 3002,
        mode: env.mode ?? 'development',
        paths: paths,
        analyzer: env.analyzer,
        platform: env.platform ?? 'desktop',
    });

    config.plugins.push(new webpack.container.ModuleFederationPlugin({
        name: 'admin',
        filename: 'remoteEntry.js',
        // Указываем, что хотим предоставить наружу
        exposes: {
            './Router': './src/router/Router.tsx',
        },
        // Указываем, какие библиотеки у нас общие и какие библиотеки должны шариться
        shared: {
            ...packageJson.dependencies,
            react: {
                eager: true, // Говорим, что сразу загружать библиотеку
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