"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchGameplayHelper = void 0;
class DropCatchGameplayHelper
{

    static BuildAliasTable(r)
    {

        var a, e;
        t = [];
        l = [];
        let o = 0;
        for ([a, e] of r) t.push(a), l.push(e), o += e;
        o < 100 && (t.push(-1), l.push(100 - o); o = 100);
        var s = t.length;
        i = new Array(s);
        for (let r = 0; r < s; r++) i[r] = l[r] * s / o;
        var p = new Array(s);
        c = new Array(s);
        let u = -1;
        f = s;
        for (let r = 0; r < s; r++) i[r] < 1 ? c[++u] = r : c[--f] = r;
        for (; 0 <= u && f < s;)
        {

            var v = c[u--];
            h = c[f++];
            i[p[v] = h] = i[h] + i[v] - 1, i[h] < 1 ? c[++u] = h : c[--f] = h
        }
        for (; f < s;) i[c[f++]] = 1;
        for (; 0 <= u;) i[c[u--]] = 1;
        return {

            Prob: i,
            Alias: p,
            Items: t,
            ItemWeights: l
        }
    }
    static SampleFromAliasTable(r)
    {

        var a = r.Items.length;
        a = Math.floor(Math.random() * a);
        return Math.random() < r.Prob[a] ? r.Items[a] : r.Items[r.Alias[a]]
    }
    static CalculateBounds(r, a, e)
    {

        e.Left = r.X - a.X / 2;
        e.Right = r.X + a.X / 2;
        e.Top = r.Y + a.Y / 2;
        e.Bottom = r.Y - a.Y / 2
    }
}
exports.DropCatchGameplayHelper = DropCatchGameplayHelper;
//# sourceMappingURL=DropCatchGameplayHelper.js.map
