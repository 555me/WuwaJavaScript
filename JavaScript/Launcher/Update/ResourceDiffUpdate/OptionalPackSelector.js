"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OptionalPackSelector = void 0;
class OptionalPackSelector
{
    static Select(t, e, o)
    {
        var a = [];
        c = [];
        let r = 0n;
        s = 0n;
        for (const i of t)
        {
            var n = i.ClassifyPacks(e, o, !1);
            for (const l of n.minPacks) a.push(l);
            for (const f of n.maxPacks) c.push(f);
            r += n.minSize, s += n.maxSize
        }
        return {
            minSize: r,
            maxSize: s,
            minPacks: a,
            maxPacks: c
        }
    }
    static SelectMax(t, e, o)
    {
        var a = [];
        let c = 0n;
        for (const s of t)
        {
            var r = s.ClassifyPacks(e, o, !0);
            for (const n of r.maxPacks) a.push(n);
            c += r.maxSize
        }
        return {
            minSize: c,
            maxSize: c,
            minPacks: a,
            maxPacks: a
        }
    }
}
exports.OptionalPackSelector = OptionalPackSelector;
//# sourceMappingURL=OptionalPackSelector.js.map
