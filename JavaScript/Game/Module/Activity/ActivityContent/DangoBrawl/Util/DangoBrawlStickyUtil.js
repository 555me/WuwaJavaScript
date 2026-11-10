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
        return this.TjS(t, i) ?? this.TjS(e, i)
    }
    static TjS(t, e)
    {
        let i;
        for (const r of t ?? []) e && r.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item || i && !this.rAS(r, i) || (i = r);
        return i
    }
    static rAS(t, e)
    {
        return t.MyPanelPosList.length !== e.MyPanelPosList.length ? t.MyPanelPosList.length > e.MyPanelPosList.length : t.MyLeftTopPos.RowIndex !== e.MyLeftTopPos.RowIndex ? t.MyLeftTopPos.RowIndex < e.MyLeftTopPos.RowIndex : t.MyLeftTopPos.ColIndex < e.MyLeftTopPos.ColIndex
    }
}
exports.DangoBrawlStickyUtil = DangoBrawlStickyUtil;
//# sourceMappingURL=DangoBrawlStickyUtil.js.map
