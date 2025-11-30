const path = require('path')
const HTMLWebPackPlugin = require('html-webpack-plugin')
module.exports = {
    mode:'development',
    entry:'./src/index.ts',
    output: {
        path: path.resolve(__dirname, './dist'),
        filename: 'bundle.js'
    }, 
    resolve: {
        extensions:['.ts','.js','.cjs','.json']
    },
    devServer:{
        port:8080,
        open:true
    },
    module:{
        rules:[
            {
                test:/\.ts$/,
                loader:'ts-loader'
            }
        ]
    },
    plugins:[
        new HTMLWebPackPlugin({
            template:'./index.html'
        })
    ]
}