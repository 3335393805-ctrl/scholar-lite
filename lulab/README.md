# Lu Lab 网站维护

本项目沿用 Scholar-Lite 的 Astro 静态网站和 BibTeX 数据方式，对页面、导航、动效和内容作了定制。源码包独立使用，原模板的占位页面已经移除。保留原 MIT 许可证。照片、图表及论文内容各自遵循原来源的使用条件。

## 预览与发布

1. 先双击 Lu-Lab-Preview.html 在浏览器中查看八个栏目。该文件内嵌图片，可离线使用。外部论文和学院链接需要联网。
2. Lu-Lab-Netlify.zip 是构建好的部署包。解压后可在 Netlify 中上传包含 index.html、pi、team 等目录的整层文件夹。手动部署可能直接替换线上版本。现有项目连接了 GitHub，下一次自动部署可能覆盖手动版本。
3. 长期维护建议把本源码包解压到独立 Git 仓库的根目录，或单独放到原仓库的 lulab 目录并把 Netlify Base directory 设为 lulab。不要直接与旧的 src/pages 合并。构建命令为 npm run build，输出目录为 dist。正式切换前先核对预览分支，并确认 Netlify 访问权限。GitHub 公开仓库中的文件本身也公开。
4. 本地使用 Node.js 22.12+ 和 npm。在源码根目录依次运行 npm ci、npm run dev。生成部署文件运行 npm run build。更新单文件预览运行 node preview.mjs。dist 中的站内链接以站点根目录为基准，需通过 Web 服务器打开。

## 更新内容

- citations.bib 管理论文。每篇保留 title、journal、author、year、doi，作者用 and 分开。年份从新到旧显示，同年按文件顺序。首页展示前三条。优先用 UTF-8 普通文字，排查 LaTeX 转义命令。数据录自学院主页九篇代表文章及 Crossref DOI 记录，年份按期刊卷期。
- team.json 管理已同意公开的成员。把下列示例中的文字换成真实资料。照片放在 public 下，未提供照片时删除 photo 字段。按数组顺序展示，可填写博士后、博士生、硕士生、毕业成员等角色。
  [{"name":["中文名","English name"],"role":["硕士研究生","Master’s student"],"research":["方向","Research"],"photo":"portrait.jpg"}]
- gallery.json 管理活动相册。图片存入 public，使用不带空格的英文文件名，建议 jpg 或 png。
  [{"photo":"event.jpg","caption":["日期和活动名称","Date and event"]}]
- news.json 每行记录包含日期、中英文标题数组和公开链接，新的放在前面。仅添加可信的 HTTPS 链接。
- src/home.html 调整首页主标题，src/site.mjs 管理各栏目文字，src/style.css 管理视觉样式，src/motion.js 控制动态网络。分子网络仅作视觉示意。
- 未经同意的姓名、照片、私人联系方式和未发表的数据请勿上传。公开前请导师确认学院照片使用、职称、项目状态、英文译名及招生信息。图形标识为网站设计稿，非校徽。

## 来源

- 导师照片、经历、论文目录、荣誉、专利概况和招聘信息 https://suat-sz.edu.cn/swyxgcxy/info/1052/1259.htm
- 2026 年项目新闻 https://suat-sz.edu.cn/swyxgcxy/info/1023/1360.htm
- 科研影像为 G. Lu et al., Nature Communications 16, 7754 (2025) 原图 1 和 3，未改动。https://doi.org/10.1038/s41467-025-63123-9 ，CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
- Scholar-Lite https://github.com/fjd2004711/scholar-lite

