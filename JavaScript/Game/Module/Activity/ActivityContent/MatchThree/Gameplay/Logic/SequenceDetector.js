"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceDetector = void 0;
const PieceComponent_1 = require("../Core/Components/PieceComponent");
MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
SolvedData_1 = require("./SolvedData");
class SequenceDetector
{
    constructor()
    {
        this.Z8S = [];
        this.e7S = [];
        this.t7S = new Set;
        this.i7S = new Set
    }
    DetectInto(e, t, a, i, r)
    {
        this.Z8S.length = 0;
        this.e7S.length = 0;
        this.i7S.clear();
        this.r7S(e, t, a);
        this.o7S(e, i);
        this.n7S(e, r)
    }
    DetectAll(t, e)
    {
        this.Z8S.length = 0;
        this.e7S.length = 0;
        this.i7S.clear();
        this.r7S(t, 0, MatchThreeGameplayDefine_1.ROWS - 1);
        for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) this.s7S(t, e);
        this.n7S(t, e)
    }
    r7S(i, e, t)
    {
        e = Math.max(0, e);
        t = Math.min(MatchThreeGameplayDefine_1.ROWS - 1, t);
        for (let a = e; a <= t; a++)
        {
            let t = 0;
            for (; t < MatchThreeGameplayDefine_1.COLS;)
            {
                var [r, h] = this.a7S(i, a, t);
                if (r)
                {
                    let e = t + 1;
                    for (; e < MatchThreeGameplayDefine_1.COLS && this.h7S(i, a, e, h);) e++;
                    r = e - t;
                    r >= SequenceDetector.l7S && this.Z8S.push(
                    {
                        Row: a,
                        Col: t,
                        Len: r
                    });
                    t = e
                }
                else t++
            }
        }
    }
    o7S(e, t)
    {
        for (const a of t) 0 <= a && a < MatchThreeGameplayDefine_1.COLS && this.s7S(e, a)
    }
    s7S(t, a)
    {
        let i = 0;
        for (; i < MatchThreeGameplayDefine_1.ROWS;)
        {
            var [r, h] = this.a7S(t, i, a);
            if (r)
            {
                let e = i + 1;
                for (; e < MatchThreeGameplayDefine_1.ROWS && this.h7S(t, e, a, h);) e++;
                r = e - i;
                r >= SequenceDetector.l7S && this.e7S.push(
                {
                    Row: i,
                    Col: a,
                    Len: r
                });
                i = e
            }
            else i++
        }
    }
    a7S(e, t, a)
    {
        e = e.GetPiece(t, a);
        return e?.IsMatchable ? [!0, e.Type] : [!1, 1]
    }
    h7S(e, t, a, i)
    {
        e = e.GetPiece(t, a);
        return !0 === e?.IsMatchable && e.Type === i
    }
    n7S(e, t)
    {
        this.t7S.clear();
        this.i7S.clear();
        for (const a of MatchThreeGameplayDefine_1.MatchShapePriority) switch (a)
        {
            case 4:
            case 5:
                this._7S(e, t, a);
                break;
            case 3:
            case 2:
            case 1:
                this.u7S(e, t, a)
        }
    }
    u7S(t, a, i)
    {
        for (let e = 0; e < this.Z8S.length; e++)
        {
            var r;
            this.t7S.has(e) || this.c7S(this.Z8S[e].Len) !== i || (this.t7S.add(e); r = this.Z8S[e], a.push(this.d7S(t, r.Row, r.Col, r.Len, !0)))
        }
        for (let e = 0; e < this.e7S.length; e++)
        {
            var h;
            this.i7S.has(e) || this.c7S(this.e7S[e].Len) !== i || (this.i7S.add(e); h = this.e7S[e], a.push(this.d7S(t, h.Row, h.Col, h.Len, !1)))
        }
    }
    _7S(a, i, r)
    {
        for (let t = 0; t < this.Z8S.length; t++)
            if (!this.t7S.has(t))
            {
                var h = this.Z8S[t];
                for (let e = 0; e < this.e7S.length; e++)
                    if (!this.i7S.has(e))
                    {
                        var s = this.e7S[e];
                        n = s.Col >= h.Col && s.Col < h.Col + h.Len;
                        l = h.Row >= s.Row && h.Row < s.Row + s.Len;
                        if (n && l && this.m7S(h, s) === r)
                        {
                            this.t7S.add(t);
                            this.i7S.add(e), i.push(this.g7S(a, h, s));
                            break
                        }
                    }
            }
    }
    d7S(e, t, a, i, r)
    {
        var h = new SolvedData_1.ItemSequence;
        return h.Type = e.GetPiece(t, a).Type, r ? (h.HStartRow = t; h.HStartCol = a; h.HLen = i; h.CenterRow = t; h.CenterCol = a + Math.floor((i - 1) / 2)) : (h.VStartRow = t; h.VStartCol = a; h.VLen = i; h.CenterRow = t + Math.floor((i - 1) / 2); h.CenterCol = a);
        h.Shape = this.c7S(i), h
    }
    g7S(e, t, a)
    {
        var i = new SolvedData_1.ItemSequence;
        return i.Type = e.GetPiece(t.Row, t.Col).Type;
        i.HStartRow = t.Row;
        i.HStartCol = t.Col;
        i.HLen = t.Len;
        i.VStartRow = a.Row;
        i.VStartCol = a.Col;
        i.VLen = a.Len;
        i.CenterRow = t.Row;
        i.CenterCol = a.Col;
        i.Shape = this.m7S(t, a), i
    }
    m7S(e, t)
    {
        var a = t.Col === e.Col || t.Col === e.Col + e.Len - 1;
        e = e.Row === t.Row || e.Row === t.Row + t.Len - 1;
        return a && e ? 4 : 5
    }
    c7S(e)
    {
        return 5 <= e ? 3 : 4 === e ? 2 : 1
    }
    HasAnyValidMove(e)
    {
        return this.zrM(e)
    }
    CollectValidMoves(e, t)
    {
        t.length = 0;
        this.zrM(e, t)
    }
    zrM(a, i)
    {
        let r = !1;
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var h = a.GetPiece(t, e);
                if (h?.Has(4))
                {
                    if (e + 1 < MatchThreeGameplayDefine_1.COLS && this.f7S(a, h, t, e, t, e + 1))
                    {
                        if (void 0 === i) return !0;
                        i.push(new MatchThreeGameplayDefine_1.ValidMove(new MatchThreeGameplayDefine_1.GridPosition(t, e), new MatchThreeGameplayDefine_1.GridPosition(t, e + 1)));
                        r = !0
                    }
                    if (t + 1 < MatchThreeGameplayDefine_1.ROWS && this.f7S(a, h, t, e, t + 1, e))
                    {
                        if (void 0 === i) return !0;
                        i.push(new MatchThreeGameplayDefine_1.ValidMove(new MatchThreeGameplayDefine_1.GridPosition(t, e), new MatchThreeGameplayDefine_1.GridPosition(t + 1, e)));
                        r = !0
                    }
                }
            }
        return r
    }
    f7S(e, t, a, i, r, h)
    {
        var s = e.GetPiece(r, h);
        if (!s?.Has(4)) return !1;
        if (t.Has(256) || s.Has(256))
        {
            var n = t.Has(256) ? t : s;
            l = n === t ? s : t;
            for (const c of n.Components)
                if ((0, PieceComponent_1.IsSwapEffectBehavior)(c) && c.CanSwapWith(l)) return !0
        }
        return (!t.IsMatchable || !s.IsMatchable || t.Type !== s.Type) && (n = new MatchThreeGameplayDefine_1.GridPosition(a, i); t = new MatchThreeGameplayDefine_1.GridPosition(r, h), e.SwapPiece(n, t); s = this.C7S(e, a, i) || this.C7S(e, r, h), e.SwapPiece(n, t), s)
    }
    HasMatchAt(e, t, a, i)
    {
        return this.WouldFormLineAt(e, t, a, i, !0) || this.WouldFormLineAt(e, t, a, i, !1)
    }
    C7S(e, t, a)
    {
        var [i, r] = this.a7S(e, t, a);
        return i && this.HasMatchAt(e, t, a, r)
    }
    WouldFormLineAt(t, a, i, r, e)
    {
        let h = 1;
        if (e)
        {
            for (let e = i - 1; 0 <= e && this.h7S(t, a, e, r); e--) h++;
            for (let e = i + 1; e < MatchThreeGameplayDefine_1.COLS && this.h7S(t, a, e, r); e++) h++
        }
        else
        {
            for (let e = a - 1; 0 <= e && this.h7S(t, e, i, r); e--) h++;
            for (let e = a + 1; e < MatchThreeGameplayDefine_1.ROWS && this.h7S(t, e, i, r); e++) h++
        }
        return h >= SequenceDetector.l7S
    }
}(exports.SequenceDetector = SequenceDetector).l7S = 3;
//# sourceMappingURL=SequenceDetector.js.map
