# 新年快乐

[打开星河，进入 2027](https://xue0-ui.github.io/xin-nian-kuai-le/)

输入收到的暗号，点击开场文字。点亮金星可以看照片，右键依次进入沙漏、星云与烟花。也可以点击画面底部的文字前进，按 Esc 返回。点击扬声器或按 M 控制声音。

## 本地运行

使用支持 WebGL 2 和 Web Crypto 的现代浏览器。用静态服务器打开 `docs/`，例如在仓库目录执行 `python -m http.server 8080 --directory docs --bind 127.0.0.1`，再访问 `http://127.0.0.1:8080/`。线上使用 HTTPS。

仓库包含完整的静态页面及源码。更改 `src/` 后用 Node.js 22 或更高版本运行 `npm ci`、`npm run build`、`npm test`。GitHub Pages 发布 main 分支下的 docs 目录。

照片和配文均在本地加密，浏览器在本机解密。公开仓库中不保存暗号，也不提供明文相册。请勿将原图或暗号提交到版本库。相册的授权范围不随代码许可转移。

## 来源

光路改编自 [jingluoyun 的 New Year 2027](https://github.com/jingluotan/new-year-2027)，星河、沙漏与烟花改编自 [zwxll（Vvxxx1223）的 Galaxy New Year](https://github.com/zwxll/galaxy-new-year)。XueFeng 定制版调整了光羊造型与步态、年份、相册、场景衔接和鼠标交互，增加暗号入口和分组混音。详见 [NOTICE](NOTICE)、[LICENSE](LICENSE) 和 [原作说明](licenses/Galaxy-New-Year.md)。

《友谊地久天长》音乐盒演奏依据 [J. Elouis 1806 年版乐谱](tools/Elouis-1806.pdf) 第 3 页制作，生成脚本见 [music-box.mjs](tools/music-box.mjs)。其他素材来源见 [credits](licenses/credits.md)。
