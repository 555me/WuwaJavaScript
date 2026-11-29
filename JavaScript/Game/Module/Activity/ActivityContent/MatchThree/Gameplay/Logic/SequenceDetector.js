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
        this.LpM = [];
        this.PpM = [];
        this.bpM = new Set;
        this.DpM = new Set
    }
    DetectInto(e, t, a, i, r)
    {
        this.LpM.length = 0;
        this.PpM.length = 0;
        this.DpM.clear();
        this.ApM(e, t, a);
        this.UpM(e, i);
        this.BpM(e, r)
    }
    DetectAll(t, e)
    {
        this.LpM.length = 0;
        this.PpM.length = 0;
        this.DpM.clear();
        this.ApM(t, 0, MatchThreeGameplayDefine_1.ROWS - 1);
        for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) this.xpM(t, e);
        this.BpM(t, e)
    }
    ApM(i, e, t)
    {
        e = Math.max(0, e);
        t = Math.min(MatchThreeGameplayDefine_1.ROWS - 1, t);
        for (let a = e; a <= t; a++)
        {
            let t = 0;
            for (; t < MatchThreeGameplayDefine_1.COLS;)
            {
                var [r, h] = this.kpM(i, a, t);
                if (r)
                {
                    let e = t + 1;
                    for (; e < MatchThreeGameplayDefine_1.COLS && this.GpM(i, a, e, h);) e++;
                    r = e - t;
                    r >= SequenceDetector.OpM && this.LpM.push(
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
    UpM(e, t)
    {
        for (const a of t) 0 <= a && a < MatchThreeGameplayDefine_1.COLS && this.xpM(e, a)
    }
    xpM(t, a)
    {
        let i = 0;
        for (; i < MatchThreeGameplayDefine_1.ROWS;)
        {
            var [r, h] = this.kpM(t, i, a);
            if (r)
            {
                let e = i + 1;
                for (; e < MatchThreeGameplayDefine_1.ROWS && this.GpM(t, e, a, h);) e++;
                r = e - i;
                r >= SequenceDetector.OpM && this.PpM.push(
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
    kpM(e, t, a)
    {
        e = e.GetPiece(t, a);
        return e?.IsMatchable ? [!0, e.Type] : [!1, 1]
    }
    GpM(e, t, a, i)
    {
        e = e.GetPiece(t, a);
        return !0 === e?.IsMatchable && e.Type === i
    }
    BpM(e, t)
    {
        this.bpM.clear();
        this.DpM.clear();
        for (const a of MatchThreeGameplayDefine_1.MatchShapePriority) switch (a)
        {
            case 4:
            case 5:
                this.qpM(e, t, a);
                break;
            case 3:
            case 2:
            case 1:
                this.FpM(e, t, a)
        }
    }
    FpM(t, a, i)
    {
        for (let e = 0; e < this.LpM.length; e++)
        {
            var r;
            this.bpM.has(e) || this.NpM(this.LpM[e].Len) !== i || (this.bpM.add(e); r = this.LpM[e], a.push(this.VpM(t, r.Row, r.Col, r.Len, !0)))
        }
        for (let e = 0; e < this.PpM.length; e++)
        {
            var h;
            this.DpM.has(e) || this.NpM(this.PpM[e].Len) !== i || (this.DpM.add(e); h = this.PpM[e], a.push(this.VpM(t, h.Row, h.Col, h.Len, !1)))
        }
    }
    qpM(a, i, r)
    {
        for (let t = 0; t < this.LpM.length; t++)
            if (!this.bpM.has(t))
            {
                var h = this.LpM[t];
                for (let e = 0; e < this.PpM.length; e++)
                    if (!this.DpM.has(e))
                    {
                        var s = this.PpM[e];
                        n = s.Col >= h.Col && s.Col < h.Col + h.Len;
                        l = h.Row >= s.Row && h.Row < s.Row + s.Len;
                        if (n && l && this.HpM(h, s) === r)
                        {
                            this.bpM.add(t);
                            this.DpM.add(e), i.push(this.jpM(a, h, s));
                            break
                        }
                    }
            }
    }
    VpM(e, t, a, i, r)
    {
        var h = new SolvedData_1.ItemSequence;
        return h.Type = e.GetPiece(t, a).Type, r ? (h.HStartRow = t; h.HStartCol = a; h.HLen = i; h.CenterRow = t; h.CenterCol = a + Math.floor((i - 1) / 2)) : (h.VStartRow = t; h.VStartCol = a; h.VLen = i; h.CenterRow = t + Math.floor((i - 1) / 2); h.CenterCol = a);
        h.Shape = this.NpM(i), h
    }
    jpM(e, t, a)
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
        i.Shape = this.HpM(t, a), i
    }
    HpM(e, t)
    {
        var a = t.Col === e.Col || t.Col === e.Col + e.Len - 1;
        e = e.Row === t.Row || e.Row === t.Row + t.Len - 1;
        return a && e ? 4 : 5
    }
    NpM(e)
    {
        return 5 <= e ? 3 : 4 === e ? 2 : 1
    }
    HasAnyValidMove(e)
    {
        return this.ExM(e)
    }
    CollectValidMoves(e, t)
    {
        t.length = 0;
        this.ExM(e, t)
    }
    ExM(a, i)
    {
        let r = !1;
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var h = a.GetPiece(t, e);
                if (h?.Has(4))
                {
                    if (e + 1 < MatchThreeGameplayDefine_1.COLS && this.$pM(a, h, t, e, t, e + 1))
                    {
                        if (void 0 === i) return !0;
                        i.push(new MatchThreeGameplayDefine_1.ValidMove(new MatchThreeGameplayDefine_1.GridPosition(t, e), new MatchThreeGameplayDefine_1.GridPosition(t, e + 1)));
                        r = !0
                    }
                    if (t + 1 < MatchThreeGameplayDefine_1.ROWS && this.$pM(a, h, t, e, t + 1, e))
                    {
                        if (void 0 === i) return !0;
                        i.push(new MatchThreeGameplayDefine_1.ValidMove(new MatchThreeGameplayDefine_1.GridPosition(t, e), new MatchThreeGameplayDefine_1.GridPosition(t + 1, e)));
                        r = !0
                    }
                }
            }
        return r
    }
    $pM(e, t, a, i, r, h)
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
        return (!t.IsMatchable || !s.IsMatchable || t.Type !== s.Type) && (n = new MatchThreeGameplayDefine_1.GridPosition(a, i); t = new MatchThreeGameplayDefine_1.GridPosition(r, h), e.SwapPiece(n, t); s = this.WpM(e, a, i) || this.WpM(e, r, h), e.SwapPiece(n, t), s)
    }
    HasMatchAt(e, t, a, i)
    {
        return this.WouldFormLineAt(e, t, a, i, !0) || this.WouldFormLineAt(e, t, a, i, !1)
    }
    WpM(e, t, a)
    {
        var [i, r] = this.kpM(e, t, a);
        return i && this.HasMatchAt(e, t, a, r)
    }
    WouldFormLineAt(t, a, i, r, e)
    {
        let h = 1;
        if (e)
        {
            for (let e = i - 1; 0 <= e && this.GpM(t, a, e, r); e--) h++;
            for (let e = i + 1; e < MatchThreeGameplayDefine_1.COLS && this.GpM(t, a, e, r); e++) h++
        }
        else
        {
            for (let e = a - 1; 0 <= e && this.GpM(t, e, i, r); e--) h++;
            for (let e = a + 1; e < MatchThreeGameplayDefine_1.ROWS && this.GpM(t, e, i, r); e++) h++
        }
        return h >= SequenceDetector.OpM
    }
}(exports.SequenceDetector = SequenceDetector).OpM = 3;
//# sourceMappingURL=SequenceDetector.js.map
