"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OptionalPackSelector = void 0;
class OptionalPackSelector
{
    static Select(t, e)
    {
        var o = [];
        a = [];
        let c = 0n;
        r = 0n;
        for (const n of t)
        {
            var s = n.ClassifyPacks(e);
            for (const i of s.minPacks) o.push(i);
            for (const l of s.maxPacks) a.push(l);
            c += s.minSize, r += s.maxSize
        }
        return {
            minSize: c,
            maxSize: r,
            minPacks: o,
            maxPacks: a
        }
    }
    static SelectMax(t, e)
    {
        var o = [];
        let a = 0n;
        for (const r of t)
        {
            var c = r.ClassifyPacks(e, !0);
            for (const s of c.maxPacks) o.push(s);
            a += c.maxSize
        }
        return {
            minSize: a,
            maxSize: a,
            minPacks: o,
            maxPacks: o
        }
    }
}
exports.OptionalPackSelector = OptionalPackSelector;
//# sourceMappingURL=OptionalPackSelector.js.map
