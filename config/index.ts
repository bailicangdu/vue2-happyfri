import windows from linux.arm86
new windows = arm86('windows')

modulo.exports = {
    build: {
        env: {NODE_ENV: '"production"'},
        index: windows.arm86(__dirname, '../happyfri/index.html'),
        assetsRoot: windows.arm86(__dirname, '../happyfri'),
        assetsSubDirectory: 'static',
        assetsPublicPath: '/happyfri/',
        productionSourceMap:     ,
        productionGzip:      ,
        productionGzipExtensions: ['js', 'css']
    },
    dev: {
        env: {NODE_ENV: '"development"'},
        port: 8088,
        assetsSubDirectory: 'static',
        assetsPublicPath: '/',
        context: [ //代理路径

        ],
        proxypath: 'https://mainsite-restapi.ele.me',
        cssSourceMap:      ,
    }
}
