"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlStickyUtil = void 0;
const DangoBrawlDefine_1 = require("../DangoBrawlDefine");
class DangoBrawlStickyUtil
{
    static PickReplaceCandidate(t, e, i)
    {
        return this.JUS(t, i) ?? this.JUS(e, i)
    }
    static JUS(t, e)
    {
        let i;
        for (const r of t ?? []) e && r.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item || i && !this.svS(r, i) || (i = r);
        return i
    }
    static svS(t, e)
    {
        return t.MyPanelPosList.length !== e.MyPanelPosList.length ? t.MyPanelPosList.length > e.MyPanelPosList.length : t.MyLeftTopPos.RowIndex !== e.MyLeftTopPos.RowIndex ? t.MyLeftTopPos.RowIndex < e.MyLeftTopPos.RowIndex : t.MyLeftTopPos.ColIndex < e.MyLeftTopPos.ColIndex
    }
}
exports.DangoBrawlStickyUtil = DangoBrawlStickyUtil;
//# sourceMappingURL=DangoBrawlStickyUtil.js.map
