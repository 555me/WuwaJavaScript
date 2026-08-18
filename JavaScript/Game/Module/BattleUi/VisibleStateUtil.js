"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisibleStateUtil = void 0;
class VisibleStateUtil
{
    static SetVisible(t, e; i = 0)
    {
        return e ? t & ~(1 << i) : t | 1 << i
    }
    static GetVisible(t)
    {
        return 0 === t
    }
    static GetVisibleByType(t, e)
    {
        return 0 == (t & 1 << e)
    }
}
exports.VisibleStateUtil = VisibleStateUtil;
//# sourceMappingURL=VisibleStateUtil.js.map
