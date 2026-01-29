import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs';
import path from 'path';
import {glob} from 'glob';

// 生成资源清单的插件
function generateAssetListPlugin() {
    return {
        name: 'generate-asset-list',
        buildStart() {
            console.log('Generating asset list...');
            // 要查询的目录（项目下的src/assets）
            const assetDir = path.resolve(__dirname, 'public/assets');
            // 匹配所有文件（排除文件夹）
            const files = glob.sync(`${assetDir}/music/*`, {nodir: true});
            // 提取文件名（相对路径）
            const fileNames = files.map(file => path.relative(`${assetDir}/music`, file));
            // 生成JSON文件，输出到dist目录
            try {
                fs.writeFile(
                    path.resolve(__dirname, 'public/assets/asset-list.json'),
                    JSON.stringify(fileNames, null, 2),
                    (err) => {
                        if (err) throw err;
                    }
                );
                console.log('Asset list generated successfully.');
            } catch (error) {
                console.error('Error generating asset list:', error);
            }
        },
    };
}

// https://vite.dev/config/
export default defineConfig({
    base: './',
    plugins: [react(), generateAssetListPlugin(),/* viteCompression({
        ext: '.gz',  // 输出的压缩文件扩展名
        algorithm: 'gzip',  // 使用 Gzip 算法
        threshold: 10240,  // 仅压缩大于 10KB 的文件
        deleteOriginFile: true,  // 是否删除源文件
        filter: /\.(js|mjs|json|css|html)$/i, // 过滤压缩文件类型
    }),*/],
})
