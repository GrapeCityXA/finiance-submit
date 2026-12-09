// 全局字体栈：英文 / 数字优先 Inter，中文回退到系统中文
export const FONT_STACK =
    '"Inter", "Microsoft YaHei", "微软雅黑", -apple-system, BlinkMacSystemFont, ' +
    '"Noto Sans", "Liberation Sans", "PingFang SC", "Hiragino Sans GB", ' +
    '"Noto Sans CJK SC", "Noto Sans SC", "WenQuanYi Micro Hei", system-ui, sans-serif'

/**
 * 让 SpreadJS 画布/单元格默认字体与页面 CSS 使用同一套字体栈。
 * 保留模板原有的默认样式，仅补充 fontFamily。
 */
export function applySpreadFont(spread) {
    if (!spread || typeof GC === 'undefined' || !GC.Spread?.Sheets) {
        return
    }
    const sheetArea = GC.Spread.Sheets.SheetArea ? GC.Spread.Sheets.SheetArea.viewport : undefined

    const applyToSheet = (sheet) => {
        if (!sheet || typeof sheet.setDefaultStyle !== 'function') {
            return
        }
        let style
        try {
            style = (sheet.getDefaultStyle && sheet.getDefaultStyle(sheetArea)) || new GC.Spread.Sheets.Style()
        } catch (e) {
            style = new GC.Spread.Sheets.Style()
        }
        style.fontFamily = FONT_STACK
        try {
            sheet.setDefaultStyle(style, sheetArea)
        } catch (e) {
            // 某些特殊工作表（如报表）可能不支持默认样式，忽略
        }
    }

    for (let i = 0; i < spread.getSheetCount(); i++) {
        applyToSheet(spread.getSheet(i))
    }

    // 后续新增的工作表也应用同一字体
    if (!spread.__fontBound && spread.bind && GC.Spread.Sheets.Events) {
        spread.bind(GC.Spread.Sheets.Events.SheetAdded, (sender, args) => {
            applyToSheet(args && args.sheet)
        })
        spread.__fontBound = true
    }

    try {
        spread.repaint()
    } catch (e) {
        // ignore
    }
}

/** 字体（含 CDN 的 Inter）加载完成后重绘一次画布，避免停留在回退字体 */
export function refreshOnFontsReady(spread) {
    if (!spread || typeof document === 'undefined' || !document.fonts) {
        return
    }
    document.fonts.ready.then(() => {
        try {
            spread.repaint()
        } catch (e) {
            // ignore
        }
    })
}
