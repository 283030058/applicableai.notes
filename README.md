# applicableai.notes

一份把 AI 从“看懂”变成“用得上”的静态知识站，内容覆盖：

- Codex 的任务协作、上下文分层与验证闭环
- OpenAI Responses API 的最小请求、可靠性、安全与排错
- CC Switch 的安装、供应商切换、直连 / 路由 / 聚合与常见问题
- 从任务简报、质量门禁到 GitHub Pages 发布的工程化工作流

## 在线访问

- 网站：<https://283030058.github.io/applicableai.notes/>
- 仓库：<https://github.com/283030058/applicableai.notes>

## 本地预览

站点没有构建步骤，可以直接打开 `index.html`，或在项目目录运行任意静态文件服务器：

```powershell
python -m http.server 4173
```

然后访问 `http://localhost:4173`。

## GitHub Pages

1. 在 GitHub 创建 `applicableai.notes` 仓库。
2. 将本目录提交并推送到 `main` 分支。
3. 打开 `Settings → Pages`。
4. 在 **Build and deployment** 中选择 **Deploy from a branch**。
5. 选择 `main` 和 `/ (root)`，保存并等待发布。

### 自定义域名

如需使用 `applicableai.notes` 自定义域名：

1. 在域名 DNS 服务商处根据 GitHub Pages 当前文档配置记录。
2. 在仓库 **Settings → Pages → Custom domain** 填写 `applicableai.notes`。
3. DNS 生效后启用 **Enforce HTTPS**。

当前版本未写死 `CNAME`，避免 DNS 尚未配置时覆盖默认的 GitHub Pages 地址。

## 内容来源

- OpenAI Codex 与 API 官方文档
- `farion1231/cc-switch` 官方仓库、README 与 FAQ
- 当前会话中可直接验证的 Codex 产品行为

产品能力与命令可能随版本更新，实际操作时请优先核对对应官方文档。
