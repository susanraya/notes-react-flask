import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  AuthForm: {
    error: "text-[14px] text-red-600",
    field: "flex flex-col gap-2",
    form: "flex flex-col gap-4",
    input:
      "h-12 w-full px-4 text-[16px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)] transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:border-[var(--brand-accent)]",
    label: "text-[14px] text-[var(--brand-fg-muted)] font-[family-name:var(--brand-font-body)]",
    link: "text-[14px] text-[var(--brand-fg)] underline underline-offset-4 transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:text-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    notice: "text-[14px] text-[var(--brand-fg-muted)] mt-4",
    root: "w-full max-w-[480px] mx-auto bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)] shadow-[4px_5px_0px_0px_var(--brand-border)] p-6 font-[family-name:var(--brand-font-body)]",
    sso: "flex flex-col gap-3 mt-6 pt-6 border-t-2 border-[var(--brand-border)]",
    ssoButton:
      "h-12 w-full px-6 text-[16px] bg-[var(--brand-primary)] text-[var(--brand-fg)] border-2 border-[var(--brand-border)] rounded-full transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    submit:
      "h-12 w-full px-6 text-[16px] bg-[var(--brand-accent)] text-[var(--brand-fg)] border-2 border-[var(--brand-border)] rounded-full shadow-[3px_3px_0px_0px_var(--brand-border)] font-[family-name:var(--brand-font-heading)] transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    title: "text-[24px] text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)] mb-6",
  },
  DataForm: {
    actions: "flex items-center justify-end gap-3 pt-5 border-t-2 border-[var(--brand-border)]",
    checkbox:
      "h-5 w-5 accent-[var(--brand-accent)] bg-[var(--brand-bg)] border-2 border-[var(--brand-border)] rounded-[3px] transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    error: "text-[14px] text-red-600",
    field: "flex flex-col gap-2",
    input:
      "h-12 w-full px-4 text-[16px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)] transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:border-[var(--brand-accent)]",
    label: "text-[14px] text-[var(--brand-fg-muted)]",
    notice: "text-[14px] text-[var(--brand-fg-muted)]",
    root: "w-full max-w-[1400px] mx-auto bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)] shadow-[3px_3px_0px_0px_var(--brand-border)] p-6 flex flex-col gap-5 font-[family-name:var(--brand-font-body)]",
    select:
      "h-12 w-full px-4 text-[16px] bg-[var(--brand-bg)] text-[var(--brand-fg)] border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)] transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    submit:
      "h-12 px-6 text-[16px] bg-[var(--brand-accent)] text-[var(--brand-fg)] border-2 border-[var(--brand-border)] rounded-full shadow-[3px_3px_0px_0px_var(--brand-border)] font-[family-name:var(--brand-font-heading)] transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    textarea:
      "w-full min-h-[120px] p-4 text-[16px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)] transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
  },
  DataList: {
    action:
      "h-10 px-4 text-[14px] bg-[var(--brand-primary)] text-[var(--brand-fg)] border-2 border-[var(--brand-border)] rounded-full transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    badge:
      "inline-flex items-center px-3 py-1 text-[14px] bg-[var(--brand-accent)] text-[var(--brand-fg)] border-2 border-[var(--brand-border)] rounded-full",
    empty:
      "p-6 text-center text-[16px] text-[var(--brand-fg-muted)] border-2 border-dashed border-[var(--brand-border)] rounded-[var(--brand-radius)]",
    error:
      "p-4 text-[14px] text-red-600 border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)]",
    image:
      "w-full h-40 object-cover border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)]",
    item: "flex flex-col gap-3 p-5 bg-[var(--brand-surface)] border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)] shadow-[3px_3px_0px_0px_var(--brand-border)] transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    itemMeta: "text-[14px] text-[var(--brand-fg-muted)]",
    itemSubtitle: "text-[16px] text-[var(--brand-fg-muted)]",
    itemTitle: "text-[20px] text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)]",
    list: "grid grid-cols-1 md:grid-cols-3 gap-6",
    root: "w-full max-w-[1400px] mx-auto flex flex-col gap-4 text-[var(--brand-fg)] font-[family-name:var(--brand-font-body)]",
    search:
      "h-12 w-full max-w-[320px] px-4 text-[16px] bg-[var(--brand-surface)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)] transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:border-[var(--brand-accent)]",
    skeleton:
      "h-40 w-full rounded-[var(--brand-radius)] bg-[var(--brand-hover)] border-2 border-[var(--brand-border)] animate-pulse motion-reduce:animate-none",
  },
  DataTable: {
    cell: "px-4 py-3 text-[14px] text-[var(--brand-fg)] align-middle",
    empty: "px-4 py-6 text-center text-[16px] text-[var(--brand-fg-muted)]",
    error: "px-4 py-3 text-[14px] text-red-600",
    filter:
      "h-10 px-4 text-[14px] bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-border)] rounded-full transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    head: "bg-[var(--brand-bg)] border-b-2 border-[var(--brand-border)]",
    headCell:
      "px-4 py-3 text-left text-[14px] text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)]",
    pageButton:
      "h-10 min-w-10 px-4 text-[14px] bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-border)] rounded-full transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    pagination: "flex items-center justify-end gap-2 p-4 border-t-2 border-[var(--brand-border)]",
    root: "w-full max-w-[1400px] mx-auto bg-[var(--brand-surface)] text-[var(--brand-fg)] border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)] shadow-[3px_3px_0px_0px_var(--brand-border)] font-[family-name:var(--brand-font-body)] p-6",
    row: "border-b border-[var(--brand-border)] transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    search:
      "h-10 w-full max-w-[320px] px-4 text-[14px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border-2 border-[var(--brand-border)] rounded-[var(--brand-radius)] transition-colors duration-180 ease-[cubic-bezier(0.2,0.9,0.2,1.04)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:border-[var(--brand-accent)]",
    skeleton:
      "h-4 w-full my-2 rounded-[var(--brand-radius)] bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none",
    table: "w-full border-collapse text-[14px] text-[var(--brand-fg)]",
    toolbar: "flex flex-wrap items-center gap-3 p-4 border-b-2 border-[var(--brand-border)]",
  },
};
