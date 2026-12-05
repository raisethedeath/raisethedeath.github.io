# raisethedeath's Paper Notes

基于 **MkDocs Material** 的论文笔记站点，发布在 <https://raisethedeath.github.io/>。

Obsidian 仓库就是 `docs/` 目录，可以直接用 Obsidian 打开编辑；站点目前**只发布 `docs/papers/` 下的论文笔记**。

## 本地预览

```bash
cd quartz   # 本仓库根目录
PYTHONPATH=./.pylibs ~/miniconda3/bin/python -m mkdocs serve
# 打开 http://127.0.0.1:8000/
```

首次需要安装依赖：

```bash
~/miniconda3/bin/python -m pip install --target ./.pylibs mkdocs-material
```

## 新增一篇论文笔记

1. 在 Obsidian 里把笔记放到 `docs/papers/<领域>/`，例如 `docs/papers/glass-jamming/`。
2. 文件名就是网页标题（建议直接用论文标题）。
3. 图片放到 `docs/Attachments/`，用 `![[图片名.png]]` 或普通 Markdown 图片链接都可以。
4. 如果用了 Obsidian 的 `[[双链]]`，运行一次转换脚本，把它们变成网页可用的链接：

```bash
node scripts/convert_links.mjs   # 转换 wikilink / 嵌入
node scripts/gen_index.mjs       # 重新生成各领域 index.md 和论文总览
```

5. 本地 `mkdocs serve` 确认后提交推送即可，GitHub Actions 会自动构建并发布。

> 现有 11 个领域目录：`active-matter`、`ants`、`active-biology`、`glass-jamming`、
> `fracture-elasticity`、`statistical-physics`、`quantum-condensed`、`soft-matter`、
> `concepts`、`ai-ml`、`misc`。

## 控制某篇笔记是否发布

在笔记的 frontmatter（Obsidian 属性）里加：

```yaml
---
publish: false
---
```

构建时会自动跳过该页面（同时不进入导航和搜索）。删除这一行或改成 `true` 即恢复发布。
`draft: true` 效果相同。

## 以后想发布课程笔记 / 其他学科

目前 `mkdocs.yml` 的 `exclude_docs` 排除了：

```
Chemistry/**  Computer_Science/**  Diary/**  Mathematics/**
Poems/**  Research_Note/**  Physics/**（课程笔记）
about.md  timeline.md
```

要发布其中某一类：

1. 从 `exclude_docs` 里删掉对应条目；
2. 先跑 `node scripts/convert_links.mjs` 把该目录的 wikilink 转换掉；
3. 重新生成首页/索引（如需分类索引，在 `scripts/gen_index.mjs` 的 `CATEGORIES` 里加目录）；
4. `mkdocs build` 检查断链后推送。

## 目录结构

```
docs/                     # Obsidian 仓库 + MkDocs 文档根目录
├── index.md              # 首页
├── papers/               # 已发布：论文笔记（11 个领域 + index.md）
├── Physics/Some_Notes/   # 未发布：课程笔记
├── Chemistry/ ...        # 未发布：其他学科
├── Diary/ Poems/         # 未发布：个人内容
├── Attachments/          # 图片等附件
└── javascripts/mathjax.js
hooks/publish.py          # 根据 publish: false 过滤页面
scripts/                  # 链接转换、索引生成
mkdocs.yml
.github/workflows/deploy.yml  # GitHub Pages 部署
```

旧的 Quartz 站点保留在 git tag `quartz-archive` 中。
