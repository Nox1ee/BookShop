const path = require('path'); 
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");

module.exports = {
    entry: './js/main.js',
    output: {
        path: path.resolve(__dirname, 'output'),
        filename: 'script.js'
    },
    mode: 'production',
    plugins: [new MiniCssExtractPlugin()],
    module: {
        rules: [
            {
                test: /\.scss$/i,
                use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"],
            },
        ],
    },
    optimization: {
        minimizer: [
        '...',
        new CssMinimizerPlugin(),
        ],
    },
    devServer: {
        static: {
            directory: path.join(__dirname, ""),
        },
        compress: true,
        port: 9000,
    },
    stats: {
        // warnings: false, // Отключает вывод предупреждений
    },
}