window.__ModuleLoader__.load({
  id: 'dsh-ai-relay-cards',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useId, useMemo, useRef, useState } = React;
    const API = '/api/relay-cards';
    const CATEGORIES = ['preference', 'avoid', 'convention', 'decision', 'background', 'next'];

    const TEXT = {
      zh: {
        title: 'AI 接力卡',
        subtitle: '让下一次对话，不必从自我介绍开始。',
        autoTitle: '自动带入对话',
        autoDesc: '在长度上限内，新会话会带入已启用的全局卡，以及当前项目目录下的卡。待确认卡不会带入。',
        privacyInline: '卡片存在本机；使用时随对话发送给当前模型。',
        budget: '自动带入上限：最多 {max} 字符；超出时按类别与更新时间保留，其余会省略。',
        budgetWarning: '按当前上限，有 {n} 张已启用卡会被自动省略：',
        budgetHint: '请合并或精简卡片。当前版本暂不支持在设置页调整上限。',
        budgetMore: '另有 {n} 张',
        approveFirst: '先展开并查看全文，再确认启用。',
        on: '已开启',
        off: '已关闭',
        stats: '{active} 张已启用 · {pending} 张待确认',
        pendingBanner: '{n} 张卡片等待你确认。确认前它们不会进入任何对话。',
        reviewPending: '查看待确认',
        newCard: '新建卡片',
        refresh: '刷新',
        exporting: '导出中…',
        export: '导出全部（含待确认）',
        exportTitle: '导出所有项目和待确认卡，生成 Markdown 文件',
        search: '搜索标题或内容',
        filterAll: '全部',
        filterGlobal: '全局',
        filterProject: '项目',
        filterPending: '待确认',
        loading: '正在读取本机接力卡…',
        loadFailed: '读取失败',
        retry: '重试',
        emptyTitle: '还没有接力卡',
        emptyBody: '在对话里说「记住：以后先给结论」。AI 会先提议一张卡；你在这里点「确认启用」后，它才会出现在下一次对话里。',
        emptyCta: '手动写第一张',
        noMatches: '没有符合条件的卡片',
        noMatchesHint: '换一个筛选或搜索词试试。',
        helpTitle: '它是怎么工作的',
        help1Title: '只有你确认的才算数',
        help1Body: '你新建的卡片直接启用；AI 提议的卡片会留在待确认区，不会进入对话。',
        help2Title: '不同项目，互不串味',
        help2Body: '项目卡只匹配同一个工作目录的会话；跨项目偏好才用全局卡。',
        help3Title: '本地保存，随时带走',
        help3Body: '卡片保存在这台电脑的 DSH 数据里；使用时随对话发给当前模型，和普通消息一样。你可以编辑、删除或导出 Markdown。',
        privacyNote: 'AI 不能确认、修改或删除卡片；它可以提交待确认草稿，但草稿不会生效，直到你在这里确认。',
        formNewTitle: '新建接力卡',
        formEditTitle: '编辑接力卡',
        fieldCategory: '类别',
        fieldScope: '适用范围',
        fieldProject: '项目目录',
        projectPlaceholder: '例如 C:\\Users\\you\\project（必须是绝对路径）',
        projectHint: '只有工作目录与它相同的会话才会带入这张卡。',
        fieldTitle: '标题',
        titlePlaceholder: '例如：回答风格',
        fieldContent: '内容',
        contentPlaceholder: '例如：先给结论，再给依据；不确定时直说，不要编造。',
        save: '保存',
        saving: '保存中…',
        cancel: '取消',
        edit: '编辑',
        delete: '删除',
        confirmDelete: '确认删除',
        approve: '确认启用',
        discard: '丢弃',
        more: '展开',
        less: '收起',
        originAgent: 'AI 提议',
        originUser: '你创建',
        category_preference: '偏好',
        category_avoid: '避坑',
        category_convention: '约定',
        category_decision: '决定',
        category_background: '背景',
        category_next: '下一步',
        scope_global: '全局',
        scope_project: '项目',
        scope_chat: '所有会话',
        pending: '待确认',
        active: '已启用',
        formErrorRequired: '请填写标题和内容。',
        formErrorTitleLength: '标题不能超过 {max} 个字符。',
        formErrorContentLength: '内容不能超过 {max} 个字符。',
        formErrorProject: '项目卡需要填写项目目录。',
        noticeSaved: '已保存',
        noticeApproved: '已确认并启用',
        noticeDiscarded: '已丢弃',
        noticeDeleted: '已删除',
        noticeSetting: '设置已更新',
        noticeExported: 'Markdown 已导出',
        exportFailed: '导出失败，请重试。',
      },
      en: {
        title: 'AI relay cards',
        subtitle: 'Stop re-explaining yourself every time you start a new chat.',
        autoTitle: 'Bring cards into chats automatically',
        autoDesc: 'Within the length budget, new chats receive enabled global cards and cards for the current project directory. Pending cards are never included.',
        privacyInline: 'Cards are stored locally; when used, they are sent to the current model with your chat.',
        budget: 'Automatic recall budget: up to {max} characters; extra cards are omitted after prioritizing category and recency.',
        budgetWarning: 'At the current limit, {n} enabled cards will be omitted from automatic recall:',
        budgetHint: 'Merge or shorten cards. This version does not let you change the limit from this page.',
        budgetMore: '{n} more',
        approveFirst: 'Expand and review the full card before approving.',
        on: 'On',
        off: 'Off',
        stats: '{active} enabled · {pending} pending',
        pendingBanner: '{n} cards are waiting for your confirmation. They will not be used in any chat until approved.',
        reviewPending: 'Review pending',
        newCard: 'New card',
        refresh: 'Refresh',
        exporting: 'Exporting…',
        export: 'Export all (incl. pending)',
        exportTitle: 'Export every project and pending card as a Markdown file',
        search: 'Search title or content',
        filterAll: 'All',
        filterGlobal: 'Global',
        filterProject: 'Project',
        filterPending: 'Pending',
        loading: 'Loading local relay cards…',
        loadFailed: 'Could not load cards',
        retry: 'Retry',
        emptyTitle: 'No relay cards yet',
        emptyBody: 'Say “Remember: give me the conclusion first” in a chat. The AI proposes a card; only after you approve it here will it be used next time.',
        emptyCta: 'Write your first card',
        noMatches: 'No cards match',
        noMatchesHint: 'Try another filter or search term.',
        helpTitle: 'How it works',
        help1Title: 'Only your confirmed cards count',
        help1Body: 'Cards you create are enabled immediately. Cards proposed by the AI stay pending and never enter a chat.',
        help2Title: 'Keep projects separate',
        help2Body: 'Project cards match only chats in the same working directory. Use a global card for preferences that span projects.',
        help3Title: 'Local and portable',
        help3Body: 'Cards are stored in DSH data on this machine and are sent to the current model with a chat when used, like any message. You can edit, delete, or export them as Markdown.',
        privacyNote: 'The AI cannot approve, edit, or delete cards. It can submit pending drafts, but they have no effect until you approve them here.',
        formNewTitle: 'New relay card',
        formEditTitle: 'Edit relay card',
        fieldCategory: 'Category',
        fieldScope: 'Applies to',
        fieldProject: 'Project directory',
        projectPlaceholder: 'e.g. C:\\Users\\you\\project (an absolute path)',
        projectHint: 'Only chats whose working directory matches this path receive the card.',
        fieldTitle: 'Title',
        titlePlaceholder: 'e.g. Answer style',
        fieldContent: 'Content',
        contentPlaceholder: 'e.g. Lead with the conclusion, then the reasoning. Say when unsure; never invent facts.',
        save: 'Save',
        saving: 'Saving…',
        cancel: 'Cancel',
        edit: 'Edit',
        delete: 'Delete',
        confirmDelete: 'Confirm delete',
        approve: 'Approve & enable',
        discard: 'Discard',
        more: 'More',
        less: 'Less',
        originAgent: 'AI suggested',
        originUser: 'You created',
        category_preference: 'Preference',
        category_avoid: 'Pitfall',
        category_convention: 'Convention',
        category_decision: 'Decision',
        category_background: 'Background',
        category_next: 'Next step',
        scope_global: 'Global',
        scope_project: 'Project',
        scope_chat: 'Every chat',
        pending: 'Pending',
        active: 'Enabled',
        formErrorRequired: 'Add a title and content.',
        formErrorTitleLength: 'The title cannot exceed {max} characters.',
        formErrorContentLength: 'The content cannot exceed {max} characters.',
        formErrorProject: 'A project card needs a project directory.',
        noticeSaved: 'Saved',
        noticeApproved: 'Approved and enabled',
        noticeDiscarded: 'Discarded',
        noticeDeleted: 'Deleted',
        noticeSetting: 'Setting updated',
        noticeExported: 'Markdown exported',
        exportFailed: 'Export failed. Please try again.',
      },
    };

    const CSS = `
.arc-root { container: arc / inline-size; box-sizing: border-box; width: 100%; min-width: 0; display: flex; flex-direction: column; gap: 16px; padding: 8px 0 16px; color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 13px; line-height: 20px; }
.arc-root *, .arc-root *::before, .arc-root *::after { box-sizing: border-box; }
.arc-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
.arc-title { margin: 0; font-size: 18px; line-height: 28px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.arc-subtitle { margin: 4px 0 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }
.arc-header-mark { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 10px; color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); }
.arc-control { display: flex; flex-direction: column; gap: 12px; padding: 14px 16px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 14px; background: var(--dsw-alias-bg-layer-1); }
.arc-control-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.arc-control-copy { min-width: 0; }
.arc-control-title { font-size: 14px; line-height: 22px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.arc-control-desc { margin: 2px 0 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.arc-control-note { margin: 4px 0 0; }
.arc-control-foot { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 12px; padding-top: 12px; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.arc-stats { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.arc-inline-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
.arc-switch { flex: none; position: relative; width: 40px; height: 24px; padding: 0; border: 1px solid var(--dsw-alias-border-l2); border-radius: 999px; background: var(--dsw-alias-bg-layer-2); cursor: pointer; transition: background .14s ease, border-color .14s ease; }
.arc-switch[aria-checked="true"] { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-brand-primary); }
.arc-switch:disabled { opacity: .55; cursor: default; }
.arc-switch-knob { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%; background: var(--dsw-alias-bg-base); transition: transform .14s ease; }
.arc-switch[aria-checked="true"] .arc-switch-knob { transform: translateX(16px); }
.arc-switch:focus-visible, .arc-btn:focus-visible, .arc-tab:focus-visible, .arc-input:focus-visible, .arc-textarea:focus-visible, .arc-select:focus-visible, .arc-edit-toggle:focus-visible, .arc-help-summary:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.arc-btn { display: inline-flex; align-items: center; justify-content: center; gap: 5px; min-height: 30px; padding: 0 12px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 13px; line-height: 20px; white-space: nowrap; cursor: pointer; }
.arc-btn:hover:not(:disabled) { background: var(--dsw-alias-bg-layer-2); }
.arc-btn:disabled { opacity: .55; cursor: default; }
.arc-tab:disabled { opacity: .52; cursor: default; }
.arc-btn-primary { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); }
.arc-btn-primary:hover:not(:disabled) { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 88%, var(--dsw-alias-label-primary)); }
.arc-btn-quiet { min-height: 26px; padding: 0 8px; border-color: transparent; color: var(--dsw-alias-label-secondary); }
.arc-btn-quiet:hover:not(:disabled) { color: var(--dsw-alias-label-primary); }
.arc-btn-danger { color: var(--dsw-alias-state-error-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 34%, var(--dsw-alias-border-l1)); }
.arc-btn-danger:hover:not(:disabled) { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }
.arc-banner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 12px; padding: 10px 12px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); font-size: 12px; line-height: 18px; }
.arc-banner-warn { border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 32%, var(--dsw-alias-border-l1)); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 10%, var(--dsw-alias-bg-layer-1)); }
.arc-banner-success { border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 32%, var(--dsw-alias-border-l1)); background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 9%, var(--dsw-alias-bg-layer-1)); }
.arc-banner-error { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 36%, var(--dsw-alias-border-l1)); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, var(--dsw-alias-bg-layer-1)); }
.arc-banner-copy { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
.arc-budget-warning-copy { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.arc-budget-detail { overflow-wrap: anywhere; color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 18px; }
.arc-dot { flex: none; width: 6px; height: 6px; margin-top: 6px; border-radius: 50%; background: var(--dsw-alias-state-warn-primary); }
.arc-dot-success { background: var(--dsw-alias-state-success-primary); }
.arc-dot-error { background: var(--dsw-alias-state-error-primary); }
.arc-list-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.arc-tabs { display: inline-flex; align-items: center; gap: 2px; padding: 2px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 10px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 4%, transparent); max-width: 100%; overflow-x: auto; }
.arc-tab { display: inline-flex; align-items: center; gap: 5px; min-height: 28px; padding: 0 9px; border: 0.5px solid transparent; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); font-family: inherit; font-size: 12px; line-height: 18px; white-space: nowrap; cursor: pointer; }
.arc-tab:hover { color: var(--dsw-alias-label-primary); }
.arc-tab[aria-pressed="true"] { border-color: var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font-weight: 500; }
.arc-tab-count { min-width: 16px; padding: 0 4px; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); color: var(--dsw-alias-label-secondary); font-size: 10px; line-height: 16px; text-align: center; font-weight: 400; }
.arc-search-wrap { position: relative; }
.arc-search-icon { position: absolute; left: 10px; top: 50%; width: 14px; height: 14px; transform: translateY(-50%); color: var(--dsw-alias-label-secondary); pointer-events: none; }
.arc-input, .arc-select, .arc-textarea { width: 100%; border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 13px; line-height: 20px; }
.arc-input, .arc-select { height: 34px; padding: 0 10px; }
.arc-search-input { padding-left: 30px; }
.arc-select { padding-right: 8px; }
.arc-textarea { min-height: 108px; padding: 8px 10px; resize: vertical; }
.arc-input::placeholder, .arc-textarea::placeholder { color: var(--dsw-alias-label-secondary); opacity: .78; }
.arc-input:hover, .arc-select:hover, .arc-textarea:hover { border-color: var(--dsw-alias-label-secondary); }
.arc-input:disabled, .arc-select:disabled, .arc-textarea:disabled { opacity: .64; cursor: not-allowed; }
.arc-card { display: flex; flex-direction: column; gap: 8px; padding: 14px 16px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.arc-card:hover { border-color: var(--dsw-alias-border-l2); }
.arc-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.arc-badges { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; min-width: 0; }
.arc-badge { display: inline-flex; align-items: center; max-width: 100%; min-height: 20px; padding: 0 7px; border-radius: 5px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 18px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.arc-badge-brand { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); color: var(--dsw-alias-label-primary); }
.arc-badge-pending { background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent); color: var(--dsw-alias-label-primary); }
.arc-badge-active { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 11%, transparent); color: var(--dsw-alias-label-primary); }
.arc-card-actions { flex: none; display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 2px; }
.arc-card-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 500; color: var(--dsw-alias-label-primary); overflow-wrap: anywhere; }
.arc-card-content { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 21px; }
.arc-card-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 8px; font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-secondary); }
.arc-meta-sep { opacity: .55; }
.arc-edit-toggle { padding: 0; border: 0; background: transparent; color: var(--dsw-alias-label-secondary); font-family: inherit; font-size: 12px; line-height: 18px; cursor: pointer; text-decoration: underline; text-underline-offset: 2px; }
.arc-edit-toggle:hover { color: var(--dsw-alias-label-primary); }
.arc-approval-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding-top: 8px; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.arc-form { display: flex; flex-direction: column; gap: 12px; padding: 16px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.arc-form-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 500; }
.arc-form-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 12px; }
.arc-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.arc-label { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.arc-field-top { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.arc-count { font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.arc-hint { margin: 0; font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-secondary); }
.arc-form-error { font-size: 12px; line-height: 18px; color: var(--dsw-alias-state-error-primary); }
.arc-form-actions { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 8px; padding-top: 2px; }
.arc-empty { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 30px 20px 28px; border: 1px dashed var(--dsw-alias-border-l2); border-radius: 12px; text-align: center; }
.arc-empty-icon { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; margin-bottom: 2px; border-radius: 12px; color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, transparent); }
.arc-empty-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 500; }
.arc-empty-body { margin: 0; max-width: 390px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 19px; }
.arc-instruction { margin: 0; padding: 8px 12px; border-left: 2px solid var(--dsw-alias-border-l2); color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 19px; }
.arc-instruction code { padding: 1px 4px; border-radius: 4px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); color: var(--dsw-alias-label-primary); font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: 11px; }
.arc-help { border-top: 0.5px solid var(--dsw-alias-border-l1); padding-top: 12px; }
.arc-help-summary { display: inline-flex; align-items: center; gap: 6px; padding: 0; border: 0; background: transparent; color: var(--dsw-alias-label-secondary); font-family: inherit; font-size: 12px; line-height: 19px; cursor: pointer; list-style: none; }
.arc-help-summary::-webkit-details-marker { display: none; }
.arc-help-summary:hover { color: var(--dsw-alias-label-primary); }
.arc-chevron { display: inline-block; transition: transform .14s ease; }
.arc-help[open] .arc-chevron { transform: rotate(90deg); }
.arc-help-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 12px; }
.arc-help-item { min-width: 0; }
.arc-step { display: inline-flex; align-items: center; justify-content: center; width: 20px; height: 20px; margin-bottom: 5px; border-radius: 6px; background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); color: var(--dsw-alias-label-primary); font-size: 11px; line-height: 20px; font-weight: 500; }
.arc-help-item h4 { margin: 0 0 3px; font-size: 12px; line-height: 18px; font-weight: 500; }
.arc-help-item p { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 18px; }
.arc-privacy { margin: 12px 0 0; padding-top: 10px; border-top: 0.5px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 18px; }
.arc-loading { display: flex; align-items: center; gap: 8px; padding: 20px 0; color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 20px; }
.arc-spinner { width: 14px; height: 14px; border: 2px solid var(--dsw-alias-border-l2); border-top-color: var(--dsw-alias-brand-primary); border-radius: 50%; animation: arc-spin .8s linear infinite; }
@keyframes arc-spin { to { transform: rotate(360deg); } }
@container arc (max-width: 460px) {
  .arc-header-mark { display: none; }
  .arc-list-head { align-items: stretch; flex-direction: column; }
  .arc-list-head .arc-btn-primary { align-self: flex-start; }
  .arc-tabs { align-self: flex-start; }
  .arc-form-grid { grid-template-columns: minmax(0, 1fr); }
  .arc-help-grid { grid-template-columns: minmax(0, 1fr); gap: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .arc-switch, .arc-switch-knob, .arc-chevron { transition: none; }
  .arc-spinner { animation-duration: 1.8s; }
}
`;

    function fmt(template, values) {
      return String(template).replace(/\{(\w+)\}/g, (match, key) => (
        Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match
      ));
    }

    function useLocale(locale) {
      const [active, setActive] = useState(() => locale.getSnapshot().active);
      useEffect(() => locale.subscribe(() => setActive(locale.getSnapshot().active)), [locale]);
      return active;
    }

    function makeDict(active) {
      return String(active || '').toLowerCase().startsWith('zh') ? TEXT.zh : TEXT.en;
    }

    async function requestJson(url, options, signal) {
      const response = await fetch(url, { credentials: 'same-origin', ...options, signal });
      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }
      if (!response.ok || !payload || payload.ok !== true) {
        const error = new Error(
          (payload && typeof payload.error === 'string' && payload.error)
          || 'Request failed (' + response.status + ')',
        );
        error.status = response.status;
        throw error;
      }
      return payload;
    }

    function getState(signal) {
      return requestJson(API + '/state', { method: 'GET' }, signal);
    }

    function postJson(suffix, body) {
      return requestJson(API + suffix, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
    }

    function projectName(cwd) {
      const parts = String(cwd || '').split(/[\\/]+/).filter(Boolean);
      return parts.length ? parts[parts.length - 1] : String(cwd || '');
    }

    function formatDate(iso, active) {
      try {
        return new Intl.DateTimeFormat(
          String(active || '').toLowerCase().startsWith('zh') ? 'zh-CN' : 'en',
          { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' },
        ).format(new Date(iso));
      } catch {
        return String(iso || '');
      }
    }

    function glyphProps(size) {
      return {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        style: { display: 'block', flex: 'none' },
      };
    }

    function RelayMark({ size = 22 }) {
      return h('svg', { ...glyphProps(size), viewBox: '0 0 36 36', strokeWidth: 2.2 },
        h('rect', { x: 4.2, y: 8.2, width: 11.6, height: 19.6, rx: 3.2 }),
        h('path', { d: 'M7.5 13.2h5M7.5 17h3.6' }),
        h('rect', { x: 20.2, y: 6.2, width: 11.6, height: 21.6, rx: 3.2 }),
        h('path', { d: 'M23.5 12.2h5M23.5 16h5M23.5 19.8h3.3' }),
        h('path', { d: 'M13.2 22.2c1.5 2.1 3.2 3.1 5 3.1 1.6 0 3.1-.7 4.5-2.1M20.5 23.4l2.5-.3-.3 2.6' }),
      );
    }

    function SearchIcon() {
      return h('svg', { ...glyphProps(14), className: 'arc-search-icon', viewBox: '0 0 24 24' },
        h('circle', { cx: 11, cy: 11, r: 6.5 }),
        h('path', { d: 'M16 16l4.5 4.5' }),
      );
    }

    function Switch({ checked, onChange, disabled, label }) {
      return h('button', {
        type: 'button',
        className: 'arc-switch',
        role: 'switch',
        'aria-checked': checked,
        'aria-label': label,
        title: label,
        disabled,
        onClick: onChange,
      }, h('span', { className: 'arc-switch-knob' }));
    }

    function Badge({ tone, title, children }) {
      const className = 'arc-badge' + (tone ? ' arc-badge-' + tone : '');
      return h('span', { className, title }, children);
    }

    function CardForm({
      initial, projects, t, busy, onSubmit, onCancel, limits, serverError, onClearError,
    }) {
      const uid = useId();
      const [category, setCategory] = useState(initial?.category || 'preference');
      const [scope, setScope] = useState(initial?.scope || 'global');
      const [cwd, setCwd] = useState(initial?.cwd || '');
      const [title, setTitle] = useState(initial?.title || '');
      const [content, setContent] = useState(initial?.content || '');
      const [formError, setFormError] = useState('');
      const errorId = uid + '-error';
      const projectListId = uid + '-projects';
      const shownError = formError || serverError || '';

      function clearErrors() {
        setFormError('');
        if (onClearError) onClearError();
      }

      async function submit(event) {
        event.preventDefault();
        setFormError('');
        if (onClearError) onClearError();
        const cleanTitle = title.trim();
        const cleanContent = content.trim();
        if (!cleanTitle || !cleanContent) {
          setFormError(t.formErrorRequired);
          return;
        }
        if ([...cleanTitle].length > limits.maxTitle) {
          setFormError(fmt(t.formErrorTitleLength, { max: limits.maxTitle }));
          return;
        }
        if ([...cleanContent].length > limits.maxContent) {
          setFormError(fmt(t.formErrorContentLength, { max: limits.maxContent }));
          return;
        }
        if (scope === 'project' && !cwd.trim()) {
          setFormError(t.formErrorProject);
          return;
        }
        const ok = await onSubmit({
          ...(initial?.id ? { id: initial.id } : {}),
          action: initial?.id ? 'update' : 'create',
          category,
          scope,
          cwd: scope === 'project' ? cwd.trim() : null,
          title: cleanTitle,
          content: cleanContent,
        });
        if (!ok) return;
      }

      return h('form', { className: 'arc-form', onSubmit: submit, noValidate: true },
        h('h3', { className: 'arc-form-title' }, initial ? t.formEditTitle : t.formNewTitle),
        h('div', { className: 'arc-form-grid' },
          h('label', { className: 'arc-field', htmlFor: uid + '-category' },
            h('span', { className: 'arc-label' }, t.fieldCategory),
            h('select', {
              id: uid + '-category',
              className: 'arc-select',
              value: category,
              onChange: event => { clearErrors(); setCategory(event.target.value); },
              disabled: busy,
            }, CATEGORIES.map(value => h('option', { key: value, value }, t['category_' + value]))),
          ),
          h('label', { className: 'arc-field', htmlFor: uid + '-scope' },
            h('span', { className: 'arc-label' }, t.fieldScope),
            h('select', {
              id: uid + '-scope',
              className: 'arc-select',
              value: scope,
              onChange: event => {
                clearErrors();
                setScope(event.target.value);
              },
              disabled: busy,
            },
            h('option', { value: 'global' }, t.scope_global + ' · ' + t.scope_chat),
            h('option', { value: 'project' }, t.scope_project)),
          ),
        ),
        scope === 'project' && h('div', { className: 'arc-field' },
          h('label', { className: 'arc-label', htmlFor: uid + '-project' }, t.fieldProject),
          h('input', {
            id: uid + '-project',
            className: 'arc-input',
            type: 'text',
            list: projectListId,
            value: cwd,
            placeholder: t.projectPlaceholder,
            onChange: event => { clearErrors(); setCwd(event.target.value); },
            disabled: busy,
            spellCheck: false,
            autoComplete: 'off',
          }),
          h('datalist', { id: projectListId },
            projects.map(value => h('option', { key: value, value }))),
          h('p', { className: 'arc-hint' }, t.projectHint),
        ),
        h('label', { className: 'arc-field', htmlFor: uid + '-title' },
          h('span', { className: 'arc-field-top' },
            h('span', { className: 'arc-label' }, t.fieldTitle),
            h('span', { className: 'arc-count' }, [...title].length + '/' + limits.maxTitle),
          ),
          h('input', {
            id: uid + '-title',
            className: 'arc-input',
            type: 'text',
            value: title,
            placeholder: t.titlePlaceholder,
            onChange: event => { clearErrors(); setTitle(event.target.value); },
            disabled: busy,
            autoComplete: 'off',
          }),
        ),
        h('label', { className: 'arc-field', htmlFor: uid + '-content' },
          h('span', { className: 'arc-field-top' },
            h('span', { className: 'arc-label' }, t.fieldContent),
            h('span', { className: 'arc-count' }, [...content].length + '/' + limits.maxContent),
          ),
          h('textarea', {
            id: uid + '-content',
            className: 'arc-textarea',
            value: content,
            placeholder: t.contentPlaceholder,
            onChange: event => { clearErrors(); setContent(event.target.value); },
            disabled: busy,
            rows: 4,
          }),
        ),
        shownError && h('div', { className: 'arc-form-error', id: errorId, role: 'alert' }, shownError),
        h('div', { className: 'arc-form-actions' },
          h('button', { type: 'button', className: 'arc-btn', onClick: onCancel, disabled: busy }, t.cancel),
          h('button', { type: 'submit', className: 'arc-btn arc-btn-primary', disabled: busy }, busy ? t.saving : t.save),
        ),
      );
    }

    function CardItem({
      card, t, activeLocale, busy, onEdit, onDelete, onApprove, onDiscard,
    }) {
      const [expanded, setExpanded] = useState(() => card.status === 'pending');
      const [confirming, setConfirming] = useState(false);
      const deleteTriggerRef = useRef(null);
      const confirmDeleteRef = useRef(null);
      useEffect(() => {
        if (confirming) confirmDeleteRef.current?.focus();
      }, [confirming]);
      const longContent = [...card.content].length > 240 || card.content.split('\n').length > 4;
      const approveBlocked = card.status === 'pending' && longContent && !expanded;
      const shownContent = longContent && !expanded
        ? [...card.content].slice(0, 240).join('').trimEnd() + '…'
        : card.content;
      const scopeTitle = card.scope === 'global' ? t.scope_chat : card.cwd;
      const scopeText = card.scope === 'global'
        ? t.scope_global + ' · ' + t.scope_chat
        : t.scope_project + ' · ' + projectName(card.cwd);
      const originText = card.origin === 'agent' ? t.originAgent : t.originUser;

      function cancelConfirm() {
        setConfirming(false);
        setTimeout(() => deleteTriggerRef.current?.focus(), 0);
      }

      return h('article', { className: 'arc-card' },
        h('div', { className: 'arc-card-top' },
          h('div', { className: 'arc-badges' },
            h(Badge, { tone: 'brand' }, t['category_' + card.category] || card.category),
            h(Badge, { title: scopeTitle }, scopeText),
            card.status === 'pending'
              ? h(Badge, { tone: 'pending' }, t.pending)
              : h(Badge, { tone: 'active' }, t.active),
          ),
          h('div', { className: 'arc-card-actions' },
            confirming
              ? [
                h('button', {
                  key: 'confirm', type: 'button', className: 'arc-btn arc-btn-danger',
                  ref: confirmDeleteRef,
                  'aria-label': t.confirmDelete + ': ' + card.title,
                  disabled: busy, onClick: () => { setConfirming(false); onDelete(card); },
                }, t.confirmDelete),
                h('button', {
                  key: 'cancel', type: 'button', className: 'arc-btn arc-btn-quiet',
                  'aria-label': t.cancel + ': ' + card.title,
                  disabled: busy, onClick: cancelConfirm,
                }, t.cancel),
              ]
              : [
                h('button', {
                  key: 'edit', type: 'button', className: 'arc-btn arc-btn-quiet',
                  'aria-label': t.edit + ': ' + card.title,
                  disabled: busy, onClick: () => onEdit(card),
                }, t.edit),
                h('button', {
                  key: 'delete', type: 'button', className: 'arc-btn arc-btn-quiet',
                  ref: deleteTriggerRef,
                  'aria-label': t.delete + ': ' + card.title,
                  disabled: busy, onClick: () => setConfirming(true),
                }, t.delete),
              ],
          ),
        ),
        h('h4', { className: 'arc-card-title' }, card.title),
        h('p', { className: 'arc-card-content' }, shownContent),
        longContent && h('button', {
          type: 'button', className: 'arc-edit-toggle',
          'aria-expanded': expanded,
          onClick: () => setExpanded(value => !value),
        }, expanded ? t.less : t.more),
        h('div', { className: 'arc-card-meta' },
          h('span', null, originText),
          h('span', { className: 'arc-meta-sep', 'aria-hidden': true }, '·'),
          h('span', null, formatDate(card.updatedAt, activeLocale)),
        ),
        card.status === 'pending' && h('div', { className: 'arc-approval-row' },
          h('button', {
            type: 'button', className: 'arc-btn arc-btn-primary',
            'aria-label': t.approve + ': ' + card.title,
            title: approveBlocked ? t.approveFirst : undefined,
            disabled: busy || approveBlocked, onClick: () => onApprove(card),
          }, t.approve),
          h('button', {
            type: 'button', className: 'arc-btn',
            'aria-label': t.discard + ': ' + card.title,
            disabled: busy, onClick: () => onDiscard(card),
          }, t.discard),
        ),
      );
    }

    function Help({ t }) {
      return h('details', { className: 'arc-help' },
        h('summary', { className: 'arc-help-summary' },
          h('span', { className: 'arc-chevron', 'aria-hidden': true }, '›'),
          t.helpTitle,
        ),
        h('div', { className: 'arc-help-grid' },
          [['1', t.help1Title, t.help1Body], ['2', t.help2Title, t.help2Body], ['3', t.help3Title, t.help3Body]]
            .map(([step, title, body]) => h('div', { className: 'arc-help-item', key: step },
              h('span', { className: 'arc-step' }, step),
              h('h4', null, title),
              h('p', null, body),
            )),
        ),
        h('p', { className: 'arc-privacy' }, t.privacyNote),
      );
    }

    function RelayCardsPanel({ locale }) {
      const active = useLocale(locale);
      const t = useMemo(() => makeDict(active), [active]);
      const [data, setData] = useState(null);
      const [loading, setLoading] = useState(true);
      const [loadError, setLoadError] = useState('');
      const [busy, setBusy] = useState(false);
      const [notice, setNotice] = useState(null);
      const [filter, setFilter] = useState('all');
      const [query, setQuery] = useState('');
      const [editing, setEditing] = useState(null);
      const [formError, setFormError] = useState('');
      const [exporting, setExporting] = useState(false);
      const requestRef = useRef(0);

      async function load(showSpinner) {
        const ticket = ++requestRef.current;
        if (showSpinner) setLoading(true);
        setLoadError('');
        try {
          const next = await getState();
          if (ticket === requestRef.current) setData(next);
        } catch (error) {
          if (ticket === requestRef.current) {
            const message = error && error.message ? error.message : String(error);
            setLoadError(message);
            setNotice({ kind: 'error', text: message });
          }
        } finally {
          if (ticket === requestRef.current) setLoading(false);
        }
      }

      useEffect(() => {
        let alive = true;
        getState()
          .then(next => { if (alive) setData(next); })
          .catch(error => { if (alive) setLoadError(error && error.message ? error.message : String(error)); })
          .finally(() => { if (alive) setLoading(false); });
        return () => { alive = false; };
      }, []);

      useEffect(() => {
        if (!notice) return undefined;
        const timer = setTimeout(() => setNotice(null), 4500);
        return () => clearTimeout(timer);
      }, [notice]);

      async function mutate(suffix, body, successText) {
        setBusy(true);
        setNotice(null);
        try {
          const next = await postJson(suffix, body);
          setData(next);
          setNotice({ kind: 'success', text: successText });
          return true;
        } catch (error) {
          setNotice({ kind: 'error', text: error && error.message ? error.message : String(error) });
          return false;
        } finally {
          setBusy(false);
        }
      }

      async function toggleAuto() {
        if (!data || busy) return;
        await mutate('/settings', { autoRecall: !data.settings.autoRecall }, t.noticeSetting);
      }

      async function submitForm(fields) {
        setBusy(true);
        setNotice(null);
        setFormError('');
        try {
          const next = await postJson('/cards', fields);
          setData(next);
          setNotice({ kind: 'success', text: t.noticeSaved });
          setEditing(null);
          if (fields.action === 'create') {
            setFilter('all');
            setQuery('');
          }
          return true;
        } catch (error) {
          setFormError(error && error.message ? error.message : String(error));
          return false;
        } finally {
          setBusy(false);
        }
      }

      async function approve(card) {
        const ok = await mutate('/cards', { action: 'approve', id: card.id }, t.noticeApproved);
        if (ok) setEditing(null);
      }

      async function discard(card) {
        const ok = await mutate('/cards', { action: 'discard', id: card.id }, t.noticeDiscarded);
        if (ok) setEditing(null);
      }

      async function remove(card) {
        const ok = await mutate('/cards', { action: 'delete', id: card.id }, t.noticeDeleted);
        if (ok) setEditing(null);
      }

      async function exportMarkdown() {
        if (exporting) return;
        setExporting(true);
        try {
          const response = await fetch(API + '/export', { method: 'GET', credentials: 'same-origin' });
          if (!response.ok) throw new Error(t.exportFailed);
          const text = await response.text();
          const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'ai-relay-cards.md';
          document.body.appendChild(link);
          link.click();
          link.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          setNotice({ kind: 'success', text: t.noticeExported });
        } catch (error) {
          setNotice({ kind: 'error', text: error && error.message ? error.message : t.exportFailed });
        } finally {
          setExporting(false);
        }
      }

      function startCreate() {
        setNotice(null);
        setFormError('');
        setEditing({ id: null });
      }

      function cancelEditing() {
        setFormError('');
        setEditing(null);
      }

      function showPending() {
        setFilter('pending');
        setQuery('');
      }

      const rootChildren = [h('style', { key: 'style' }, CSS)];
      const header = h('header', { className: 'arc-header', key: 'header' },
        h('div', null,
          h('h2', { className: 'arc-title' }, t.title),
          h('p', { className: 'arc-subtitle' }, t.subtitle),
        ),
        h('span', { className: 'arc-header-mark' }, h(RelayMark, { size: 22 })),
      );

      if (loading) {
        rootChildren.push(header, h('div', { className: 'arc-loading', role: 'status' },
          h('span', { className: 'arc-spinner', 'aria-hidden': true }),
          h('span', null, t.loading),
        ));
        return h('div', { className: 'arc-root' }, rootChildren);
      }

      if (!data) {
        rootChildren.push(header,
          h('div', { className: 'arc-banner arc-banner-error', role: 'alert' },
            h('span', null, t.loadFailed + (loadError ? '：' + loadError : '')),
            h('button', { type: 'button', className: 'arc-btn', onClick: () => load(true) }, t.retry),
          ),
        );
        return h('div', { className: 'arc-root' }, rootChildren);
      }

      const cards = data.cards || [];
      const lowerQuery = query.trim().toLowerCase();
      const filtered = cards
        .filter((card) => {
          if (filter === 'global') return card.scope === 'global';
          if (filter === 'project') return card.scope === 'project';
          if (filter === 'pending') return card.status === 'pending';
          return true;
        })
        .filter((card) => {
          if (!lowerQuery) return true;
          return [card.title, card.content, t['category_' + card.category] || '', card.cwd || '']
            .some(value => String(value).toLowerCase().includes(lowerQuery));
        })
        .sort((a, b) => {
          if (a.status !== b.status) return a.status === 'pending' ? -1 : 1;
          return String(b.updatedAt).localeCompare(String(a.updatedAt));
        });
      const counts = {
        all: cards.length,
        global: cards.filter(card => card.scope === 'global').length,
        project: cards.filter(card => card.scope === 'project').length,
        pending: cards.filter(card => card.status === 'pending').length,
      };
      const tabs = [
        ['all', t.filterAll],
        ['global', t.filterGlobal],
        ['project', t.filterProject],
        ['pending', t.filterPending],
      ];
      const editingCard = editing && editing.id ? cards.find(card => card.id === editing.id) || null : null;
      const editingValue = editing ? editingCard : null;
      const editingVisibleInList = Boolean(
        editing && editing.id && filtered.some(card => card.id === editing.id),
      );
      const showTopForm = Boolean(editing && (!editing.id || !editingVisibleInList));

      rootChildren.push(header);
      rootChildren.push(h('section', { className: 'arc-control', key: 'control', 'aria-label': t.autoTitle },
        h('div', { className: 'arc-control-row' },
          h('div', { className: 'arc-control-copy' },
            h('div', { className: 'arc-control-title' }, t.autoTitle),
            h('p', { className: 'arc-control-desc' }, t.autoDesc),
            h('p', { className: 'arc-hint arc-control-note' }, t.privacyInline),
            h('p', { className: 'arc-hint arc-control-note' }, fmt(t.budget, { max: data.preview.maxChars })),
          ),
          h(Switch, {
            checked: data.settings.autoRecall,
            onChange: toggleAuto,
            disabled: busy,
            label: t.autoTitle + ' (' + (data.settings.autoRecall ? t.on : t.off) + ')',
          }),
        ),
        h('div', { className: 'arc-control-foot' },
          h('span', { className: 'arc-stats' }, fmt(t.stats, { active: data.stats.active, pending: data.stats.pending })),
          h('div', { className: 'arc-inline-actions' },
            h('button', {
              type: 'button', className: 'arc-btn arc-btn-quiet', disabled: busy,
              onClick: () => load(false),
            }, t.refresh),
            h('button', {
              type: 'button', className: 'arc-btn arc-btn-quiet', disabled: exporting,
              title: t.exportTitle,
              onClick: exportMarkdown,
            }, exporting ? t.exporting : t.export),
          ),
        ),
      ));

      if (notice) {
        rootChildren.push(h('div', {
          className: 'arc-banner arc-banner-' + (notice.kind === 'error' ? 'error' : 'success'),
          role: notice.kind === 'error' ? 'alert' : 'status',
          key: 'notice',
        },
        h('div', { className: 'arc-banner-copy' },
          h('span', { className: 'arc-dot ' + (notice.kind === 'error' ? 'arc-dot-error' : 'arc-dot-success'), 'aria-hidden': true }),
          h('span', null, notice.text),
        ),
        ));
      }

      if (data.stats.pending > 0 && filter !== 'pending' && !editing) {
        rootChildren.push(h('div', { className: 'arc-banner arc-banner-warn', role: 'status', key: 'pending-banner' },
          h('div', { className: 'arc-banner-copy' },
            h('span', { className: 'arc-dot', 'aria-hidden': true }),
            h('span', null, fmt(t.pendingBanner, { n: data.stats.pending })),
          ),
          h('button', { type: 'button', className: 'arc-btn', onClick: showPending }, t.reviewPending),
        ));
      }

      if (data.preview && data.preview.omittedCards.length > 0) {
        const omitted = data.preview.omittedCards;
        const describeWhere = (card) => {
          if (card.scope === 'global') return t.scope_chat;
          return [...new Set(card.where.filter(value => typeof value === 'string'))]
            .map(value => projectName(value)).join('、');
        };
        const detail = omitted.slice(0, 3)
          .map(card => card.title + '（' + describeWhere(card) + '）').join('；');
        const rest = omitted.length > 3 ? '；' + fmt(t.budgetMore, { n: omitted.length - 3 }) : '';
        rootChildren.push(h('div', { className: 'arc-banner arc-banner-warn', role: 'status', key: 'budget-warning' },
          h('div', { className: 'arc-banner-copy' },
            h('span', { className: 'arc-dot', 'aria-hidden': true }),
            h('div', { className: 'arc-budget-warning-copy' },
              h('div', null, fmt(t.budgetWarning, { n: omitted.length })),
              h('div', { className: 'arc-budget-detail' }, detail + rest),
              h('div', { className: 'arc-hint' }, t.budgetHint),
            ),
          ),
        ));
      }

      if (showTopForm) {
        rootChildren.push(h(CardForm, {
          key: editingValue ? 'edit-' + editingValue.id : 'new-card',
          initial: editingText(editingValue),
          projects: data.projects || [],
          t,
          busy,
          onSubmit: submitForm,
          onCancel: cancelEditing,
          limits: data.limits,
          serverError: formError,
          onClearError: () => setFormError(''),
        }));
      }

      rootChildren.push(h('div', { className: 'arc-list-head', key: 'list-head' },
        h('div', { className: 'arc-tabs', role: 'group', 'aria-label': t.title },
          tabs.map(([value, label]) => h('button', {
            key: value,
            type: 'button',
            className: 'arc-tab',
            'aria-pressed': filter === value,
            disabled: Boolean(editing),
            onClick: () => setFilter(value),
          }, label, h('span', { className: 'arc-tab-count' }, counts[value]))),
        ),
        !editing && h('button', {
          type: 'button', className: 'arc-btn arc-btn-primary', onClick: startCreate,
        }, '＋ ' + t.newCard),
      ));

      rootChildren.push(h('div', { className: 'arc-search-wrap', key: 'search' },
        h(SearchIcon),
        h('input', {
          type: 'search',
          className: 'arc-input arc-search-input',
          value: query,
          placeholder: t.search,
          'aria-label': t.search,
          disabled: Boolean(editing),
          onChange: event => setQuery(event.target.value),
        }),
      ));

      if (cards.length === 0 && !editing) {
        rootChildren.push(h('div', { className: 'arc-empty', key: 'empty' },
          h('span', { className: 'arc-empty-icon' }, h(RelayMark, { size: 24 })),
          h('h3', { className: 'arc-empty-title' }, t.emptyTitle),
          h('p', { className: 'arc-empty-body' }, t.emptyBody),
          h('button', { type: 'button', className: 'arc-btn arc-btn-primary', onClick: startCreate }, t.emptyCta),
        ));
      } else if (filtered.length === 0 && !(editing && !editing.id && cards.length === 0)) {
        rootChildren.push(h('div', { className: 'arc-empty', key: 'no-matches' },
          h('h3', { className: 'arc-empty-title' }, t.noMatches),
          h('p', { className: 'arc-empty-body' }, t.noMatchesHint),
        ));
      } else {
        for (const card of filtered) {
          if (editing && editing.id === card.id) {
            rootChildren.push(h(CardForm, {
              key: 'inline-edit-' + card.id,
              initial: editingText(card),
              projects: data.projects || [],
              t,
              busy,
              onSubmit: submitForm,
              onCancel: cancelEditing,
              limits: data.limits,
              serverError: formError,
              onClearError: () => setFormError(''),
            }));
            continue;
          }
          rootChildren.push(h(CardItem, {
            key: card.id,
            card,
            t,
            activeLocale: active,
            busy: busy || Boolean(editing),
            onEdit: () => { setNotice(null); setFormError(''); setEditing(card); },
            onDelete: remove,
            onApprove: approve,
            onDiscard: discard,
          }));
        }
      }

      rootChildren.push(h(Help, { t, key: 'help' }));
      return h('div', { className: 'arc-root' }, rootChildren);
    }

    function editingText(value) {
      if (!value) return null;
      return {
        id: value.id || null,
        category: value.category || 'preference',
        scope: value.scope || 'global',
        cwd: value.cwd || '',
        title: value.title || '',
        content: value.content || '',
      };
    }

    function RelaySectionIcon({ size = 20 }) {
      return h(RelayMark, { size: size - 2 || 18 });
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const label = () => (
          String(ctx.locale.getSnapshot().active || '').toLowerCase().startsWith('zh') ? 'AI 接力卡' : 'AI relay cards'
        );
        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'ai-relay-cards',
          order: 30,
          label,
        }, props => h(RelayCardsPanel, { ...props, locale: ctx.locale })));
        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon',
          id: 'ai-relay-cards',
          label,
        }, RelaySectionIcon));
      },
    };
  },
});
