"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TetrisUtils = void 0;
class TetrisUtils
{

    static CreateInstance(r)
    {

        var s = [];
        t = r.Matrix.length;
        if (0 < t)
        {

            var a = r.Matrix[0].length;
            for (let e = 0; e < t; e++)
                for (let t = 0; t < a; t++) 1 === r.Matrix[e][t] && s.push(
                {

                    Row: e,
                    Column: t
                })
        }
        return {

            ConfigId: r.Id,
            Offsets: s,
            ColorId: 0,
            GemType: 0,
            GemFill: 0,
            GemOffSet: 0
        }
    }
    static FindAnchorOffset(t)
    {

        if (0 === t.length) return {

            Row: 0,
            Column: 0
        };
        let e = 0;
        r = 0;
        t.forEach(t =>
        {

            e += t.Row, r += t.Column
        });
        const s = e / t.length;
        a = r / t.length;
        let o = Number.MAX_VALUE;
        i = t[0];
        return t.forEach(t =>
        {

            var e = Math.pow(t.Row - s, 2) + Math.pow(t.Column - a, 2);
            e < o && (o = e; i = t)
        }), i
    }
    static GetRandomIndices(e, t)
    {

        var r = [];
        for (let t = 0; t < e; t++) r.push(t);
        for (let t = e - 1; 0 < t; t--)
        {

            var s = Math.floor(Math.random() * (t + 1));
[r[t], r[s]] = [r[s], r[t]]
        }
        return r.slice(0, t)
    }
    static CheckLevelMode(t)
    {

        return 3 === t.Mode ? 3 : t.TargetResult.get(0) && 0 < t.TargetResult.get(0) ? 1 : 2
    }
    static IsEggLevel(t)
    {

        return 2 === t.Mode
    }
    static IsHardLevel(t)
    {

        return 1 === t.Mode
    }
    static IsActivityLevel(t)
    {

        return 1 === t.Mode || 0 === t.Mode || 2 === t.Mode
    }
    static GenPosKey(t, e)
    {

        return 100 * t + e
    }
    static ParsePosKey(t)
    {

        return {

            Row: Math.floor(t / 100),
            Column: t % 100
        }
    }
}
exports.TetrisUtils = TetrisUtils;
//# sourceMappingURL=TetrisUtils.js.map
