"use strict";

function normalizeAssetPath(t)
{
    if (!t) return t;
    let e = t.replace(/\\/g, "/");
    t = (e = e.startsWith("/") ? e : "/" + e).substring(e.lastIndexOf("/") + 1);
    return t.includes(".") ? e : e + "." + t
}
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.validateTargetAssetPath = exports.normalizeAssetPath = void 0;
exports.normalizeAssetPath = normalizeAssetPath;
const forbiddenCharPattern = /[\u0000-\u001F\u007F:]/;

function validateTargetAssetPath(t, e)
{
    var a, r;
    o = t.trim();
    if (!o) return {
        Ok: !1,
        Reason: "EMPTY",
        Detail: t
    };
    if (e.startsWith("/") && e.endsWith("/")) return a = 0 < (o = (t = normalizeAssetPath(o)).lastIndexOf(".")) ? t.substring(0, o) : t;
    o = 0 < o ? t.substring(o + 1) : "", forbiddenCharPattern.test(a) || !o || o.includes(".") || (r = a.split("/").slice(1)).some(t => !t || "." === t || ".." === t) || r[r.length - 1] !== o || a === e.substring(0, e.length - 1) || a === e ?
    {
        Ok: !1,
        Reason: "INVALID_FORMAT",
        Detail: t
    } : a.toLowerCase().startsWith(e.toLowerCase()) ?
    {
        Ok: !0,
        NormalizedPath: t
    } :
    {
        Ok: !1,
        Reason: "OUTSIDE_ROOT",
        Detail: t
    };
    throw new Error("validateTargetAssetPath: allowedRoot 必须以 / 开头并以 / 结尾，实际为 " + e)
}
exports.validateTargetAssetPath = validateTargetAssetPath;
//# sourceMappingURL=AssetPathUtil.js.map
