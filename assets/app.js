(() => {
  const root = document.documentElement;
  const body = document.body;
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".site-nav");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const progress = document.querySelector("[data-progress]");
  const searchDialog = document.querySelector("[data-search-dialog]");
  const searchOpeners = document.querySelectorAll("[data-search-open]");
  const searchClose = document.querySelector("[data-search-close]");
  const searchInput = document.querySelector("[data-search-input]");
  const searchHint = document.querySelector("[data-search-hint]");
  const searchResults = document.querySelector("[data-search-results]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const params = new URLSearchParams(window.location.search);

  const searchIndex = [
    {
      title: "Codex 的心智模型",
      section: "Codex",
      description: "任务、工作区、权限与可验证结果",
      keywords: "agent 代理 自动写代码 协作 工程师",
      target: "codex-mental-model"
    },
    {
      title: "五步协作法",
      section: "Codex",
      description: "从任务边界、调查、小步修改到审查与沉淀",
      keywords: "工作流 计划 修改 审查 验收",
      target: "codex-workflow"
    },
    {
      title: "上下文分层与 AGENTS.md",
      section: "Codex",
      description: "当前任务、仓库规则、项目配置、技能与连接器",
      keywords: "context AGENTS.md config.toml skill plugin mcp",
      target: "codex-context"
    },
    {
      title: "Codex 常用命令",
      section: "Codex",
      description: "启动、登录、恢复会话与非交互执行",
      keywords: "codex exec resume login cli help",
      target: "codex-commands"
    },
    {
      title: "Codex 任务简报模板",
      section: "Codex",
      description: "目标、现状、约束和验收标准",
      keywords: "prompt 提示词 模板 任务说明",
      target: "codex-prompt"
    },
    {
      title: "Responses API 请求模型",
      section: "API",
      description: "鉴权、模型、输入、输出与工具调用",
      keywords: "openai responses endpoint api key bearer",
      target: "api-model"
    },
    {
      title: "第一条 API 请求",
      section: "API",
      description: "可运行的 cURL 与 Python 示例",
      keywords: "curl python openai sdk responses.create output_text",
      target: "api-first-call"
    },
    {
      title: "API 可靠性",
      section: "API",
      description: "超时、重试、幂等、可观测性与降级",
      keywords: "429 5xx timeout retry backoff 错误 排错",
      target: "api-reliability"
    },
    {
      title: "API 密钥安全",
      section: "API",
      description: "服务端环境变量、轮换、日志与输出校验",
      keywords: "密钥 key 泄漏 环境变量 安全 gitignore",
      target: "api-safety"
    },
    {
      title: "CC Switch 是什么",
      section: "CC Switch",
      description: "集中管理 Claude Code、Codex 等供应商配置",
      keywords: "ccswitch cc-switch provider 供应商 codex claude code",
      target: "ccswitch-what"
    },
    {
      title: "CC Switch 上手步骤",
      section: "CC Switch",
      description: "安装、备份、导入、供应商档案与健康检查",
      keywords: "安装 windows mac homebrew releases msi 配置",
      target: "ccswitch-start"
    },
    {
      title: "直连、路由与模型聚合",
      section: "CC Switch",
      description: "Direct、Routing、Aggregation 的差异",
      keywords: "direct routing aggregation 本地路由 PROXY_MANAGED",
      target: "ccswitch-modes"
    },
    {
      title: "CC Switch 的边界与排错",
      section: "CC Switch",
      description: "Codex 重启、官方登录、第三方条款与安全",
      keywords: "重启 404 405 daemon 官方订阅 第三方",
      target: "ccswitch-gotchas"
    },
    {
      title: "最小交付闭环",
      section: "Workflow",
      description: "任务契约、最小改动、证据与沉淀",
      keywords: "工程化 交付 测试 构建 截图",
      target: "workflow-loop"
    },
    {
      title: "质量门禁",
      section: "Workflow",
      description: "六项发布前检查",
      keywords: "quality check 可访问性 安全 代码 diff",
      target: "workflow-standards"
    },
    {
      title: "GitHub Pages 发布",
      section: "Workflow",
      description: "静态站点、自定义域名与 HTTPS",
      keywords: "github pages git deploy 部署 cname dns",
      target: "workflow-deploy"
    },
    {
      title: "故障排查顺序",
      section: "Workflow",
      description: "复现、定位、最小化、验证与记录",
      keywords: "debug 排错 问题 根因",
      target: "workflow-debug"
    },
    {
      title: "官方资料入口",
      section: "Sources",
      description: "OpenAI 文档、CC Switch 仓库与官网",
      keywords: "source docs 官方 资料 链接",
      target: "sources"
    }
  ];

  const updateThemeMeta = () => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.content = root.dataset.theme === "dark" ? "#10120f" : "#f4f0e7";
    }
  };

  const setTheme = (theme) => {
    root.dataset.theme = theme;
    try {
      localStorage.setItem("applicableai-theme", theme);
    } catch {}
    updateThemeMeta();
  };

  updateThemeMeta();

  if (params.get("theme") === "dark" || params.get("theme") === "light") {
    setTheme(params.get("theme"));
  }

  themeToggle?.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  const closeMenu = () => {
    nav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  };

  menuToggle?.addEventListener("click", () => {
    const open = nav?.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!nav?.classList.contains("is-open")) return;
    if (header?.contains(event.target)) return;
    closeMenu();
  });

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, scrollTop / scrollable)) : 0;
    if (progress) progress.style.width = `${ratio * 100}%`;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  };

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const container = button.closest(".code-card, .install-line");
      const code = container?.querySelector("code");
      if (!code) return;
      const initial = button.textContent;
      try {
        await copyText(code.textContent);
        button.textContent = "已复制";
        button.classList.add("is-copied");
      } catch {
        button.textContent = "复制失败";
      }
      window.setTimeout(() => {
        button.textContent = initial;
        button.classList.remove("is-copied");
      }, 1600);
    });
  });

  document.querySelector("[data-back-to-top]")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const navLinks = [...document.querySelectorAll(".site-nav a")];
  const navTargets = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActiveNav = () => {
    const marker = window.innerHeight * 0.3;
    let activeId = "";
    navTargets.forEach((target) => {
      if (target.getBoundingClientRect().top <= marker) activeId = target.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
    });
  };

  window.addEventListener("scroll", setActiveNav, { passive: true });
  setActiveNav();

  document.querySelectorAll(".guide-section").forEach((guide) => {
    const links = [...guide.querySelectorAll(".toc a")];
    const sections = links
      .map((link) => guide.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const syncToc = () => {
      const marker = window.innerHeight * 0.28;
      let active = null;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) active = section.id;
      });
      links.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${active}`);
      });
    };

    window.addEventListener("scroll", syncToc, { passive: true });
    syncToc();
  });

  const normalize = (value) =>
    value
      .toLocaleLowerCase("zh-CN")
      .replace(/\s+/g, " ")
      .trim();

  let selectedResult = -1;
  let currentMatches = [];

  const getMatches = (query) => {
    const normalized = normalize(query);
    if (!normalized) return [];
    const terms = normalized.split(" ").filter(Boolean);
    return searchIndex
      .map((item) => {
        const haystack = normalize(`${item.title} ${item.section} ${item.description} ${item.keywords}`);
        const score = terms.reduce((total, term) => {
          if (normalize(item.title).includes(term)) return total + 4;
          if (normalize(item.keywords).includes(term)) return total + 2;
          if (haystack.includes(term)) return total + 1;
          return total;
        }, 0);
        return { item, score };
      })
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ item }) => item)
      .slice(0, 8);
  };

  const goToResult = (item) => {
    searchDialog?.close();
    const target = document.getElementById(item.target);
    if (!target) return;
    history.replaceState(null, "", `#${item.target}`);
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => target.setAttribute("tabindex", "-1"), 0);
    target.focus({ preventScroll: true });
  };

  const selectResult = (index) => {
    currentMatches.forEach((item) => item.button?.classList.remove("is-selected"));
    selectedResult = Math.max(0, Math.min(index, currentMatches.length - 1));
    currentMatches[selectedResult]?.button?.classList.add("is-selected");
    currentMatches[selectedResult]?.button?.scrollIntoView({ block: "nearest" });
  };

  const renderSearch = (query) => {
    const matches = getMatches(query);
    currentMatches = matches;
    selectedResult = matches.length ? 0 : -1;
    searchResults.replaceChildren();

    if (!query.trim()) {
      searchHint.textContent = "输入关键词开始搜索，例如“密钥”“重启”“路由”。";
      searchResults.hidden = true;
      return;
    }

    searchHint.textContent = matches.length ? `找到 ${matches.length} 条相关笔记` : "没有找到匹配内容，换个关键词试试。";

    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = "可以尝试：Codex、API Key、重启、测试、GitHub Pages。";
      searchResults.appendChild(empty);
      searchResults.hidden = false;
      return;
    }

    matches.forEach((item, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "search-result";
      button.dataset.target = item.target;
      button.innerHTML = `
        <span class="result-index">${String(index + 1).padStart(2, "0")}</span>
        <span class="result-copy">
          <strong>${item.title}</strong>
          <small>${item.section} · ${item.description}</small>
        </span>
        <span class="result-arrow" aria-hidden="true">↗</span>
      `;
      button.addEventListener("mouseenter", () => selectResult(index));
      button.addEventListener("click", () => goToResult(item));
      item.button = button;
      searchResults.appendChild(button);
    });

    searchResults.hidden = false;
    selectResult(0);
  };

  const openSearch = () => {
    if (!searchDialog) return;
    if (typeof searchDialog.showModal === "function") {
      searchDialog.showModal();
    } else {
      searchDialog.setAttribute("open", "");
    }
    document.body.style.overflow = "hidden";
    window.setTimeout(() => searchInput?.focus(), 40);
    renderSearch(searchInput?.value || "");
  };

  const closeSearch = () => {
    if (!searchDialog?.open && !searchDialog?.hasAttribute("open")) return;
    if (typeof searchDialog.close === "function") {
      searchDialog.close();
    } else {
      searchDialog.removeAttribute("open");
    }
  };

  searchOpeners.forEach((button) => button.addEventListener("click", openSearch));
  searchClose?.addEventListener("click", closeSearch);
  searchInput?.addEventListener("input", (event) => renderSearch(event.target.value));

  searchDialog?.addEventListener("close", () => {
    document.body.style.overflow = "";
  });

  searchDialog?.addEventListener("click", (event) => {
    if (event.target === searchDialog) closeSearch();
  });

  searchInput?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      selectResult(selectedResult + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      selectResult(selectedResult - 1);
    } else if (event.key === "Enter" && selectedResult >= 0) {
      event.preventDefault();
      const item = currentMatches[selectedResult];
      if (item) goToResult(item);
    }
  });

  document.addEventListener("keydown", (event) => {
    const activeTag = document.activeElement?.tagName?.toLowerCase();
    const isTyping = ["input", "textarea", "select"].includes(activeTag) || document.activeElement?.isContentEditable;
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    } else if (event.key === "/" && !isTyping && !searchDialog?.open) {
      event.preventDefault();
      openSearch();
    }
  });

  const requestedView = params.get("view");
  if (requestedView && document.getElementById(requestedView)) {
    window.addEventListener("load", () => {
      const target = document.getElementById(requestedView);
      target?.scrollIntoView({ behavior: "auto", block: "start" });
      target?.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
    }, { once: true });
  }

  if (params.has("debug")) {
    window.addEventListener("load", () => {
      const output = document.createElement("pre");
      output.id = "debug-layout";
      output.hidden = true;
      const offsets = {};
      document.querySelectorAll("main > section[id], main > article[id], .article-block[id]").forEach((element) => {
        offsets[element.id] = Math.round(element.getBoundingClientRect().top + window.scrollY);
      });
      output.textContent = JSON.stringify({
        viewport: [window.innerWidth, window.innerHeight],
        offsets
      });
      body.appendChild(output);
    }, { once: true });
  }

  if (params.has("search")) {
    window.addEventListener("load", () => {
      openSearch();
      if (searchInput) {
        searchInput.value = params.get("search") || "";
        renderSearch(searchInput.value);
      }
    }, { once: true });
  }
})();
