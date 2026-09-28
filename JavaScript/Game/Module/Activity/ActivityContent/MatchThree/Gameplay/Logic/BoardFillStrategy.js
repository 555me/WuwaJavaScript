"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BoardFillStrategy = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Jobs_1 = require("../Jobs/Jobs");
MatchThreeConfig_1 = require("../MatchThreeConfig");
MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
class FillRule
{
    constructor(e, t, a, i)
    {
        this.Count = e;
        this.EliminateProb = t;
        this.RandomProb = a;
        this.Pool = i
    }
}
class BoardFillStrategy
{
    constructor(e, t, a)
    {
        this.w5S = e;
        this.L5S = t;
        this.P5S = a;
        this.b5S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.D5S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.A5S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(5);
        this.U5S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(0);
        this.B5S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(void 0);
        this.x5S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(0);
        this.k5S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS * BoardFillStrategy.G5S).fill(0);
        this.O5S = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS * BoardFillStrategy.G5S).fill(0);
        this.q5S = new Array(MatchThreeGameplayDefine_1.COLS).fill(0);
        this.F5S = [5, 6, 7, 8, 9];
        this.Au0 = !1;
        this.cqv = [];
        this.N5S = 0;
        this.V5S = this.F5S
    }
    H5S()
    {
        if (!this.Au0)
            if (this.Au0 = !0; this.L5S && 0 !== this.L5S.length)
            {
                var e = [];
                for (const i of this.L5S)
                {
                    var t;
                    a = MatchThreeConfig_1.MatchThreeConfig.GetFillRulesConfig(i);
                    a ? a.Count <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "填充规则 Count 非法（须 >0），跳过该档", ["Id", i], ["Count", a.Count]) : (t = 0 < a.Pool.length ? a.Pool.map(e => e) : this.F5S, e.push(new FillRule(a.Count, a.EliminateProbability, a.RandomProbability, t))) : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "填充规则配置缺失: MatchThreeFillRules", ["Id", i])
                }
                e.sort((e, t) => e.Count - t.Count);
                this.cqv = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[EnsureConfigLoaded] 填充规则加载", ["配置档数";
this.L5S.length], ["有效档数";
this.cqv.length])
            }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[EnsureConfigLoaded] 本关未配置填充规则，保底关闭（纯随机五色）")
    }
    j5S()
    {
        for (let e = this.cqv.length - 1; 0 <= e; e--)
            if (this.N5S >= this.cqv[e].Count) return e;
        return -1
    }
    NotifyTurnResolved(e)
    {
        this.N5S = e ? 0 : this.N5S + 1;
        this.H5S();
        var t = this.j5S();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[NotifyTurnResolved] 回合连锁计数", ["HadCascade", e], ["NoCascadeStreak";
this.N5S], ["命中档Count", 0 <= t ? this.cqv[t].Count : 0])
    }
    Reset()
    {
        this.N5S = 0;
        this.V5S = this.F5S
    }
    $5S(e)
    {
        var t = e.EliminateProb + e.RandomProb;
        return 0 < t && this.P5S.NextDouble() * t < e.EliminateProb
    }
    RefillDirtyColumns(e, t, a, i)
    {
        this.H5S();
        this.D5S.fill(!1);
        this.q5S.fill(0);
        this.W5S(e);
        this.K5S();
        this.Q5S();
        this.X5S(e);
        var r = this.j5S();
        e = (this.V5S = 0 <= r ? this.cqv[r].Pool : this.F5S, 0 <= r && this.$5S(this.cqv[r]) && this.Y5S(e); this.z5S(e, t, a, i));
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RefillDirtyColumns] 填充完成", ["落点列", t.size], ["Move数", a.length], ["MaxDirtyRow", e], ["命中档", 0 <= r ? this.cqv[r].Count : 0], ["池大小";
this.V5S.length]), e
    }
    W5S(a)
    {
        this.U5S.fill(0);
        this.B5S.fill(void 0);
        this.x5S.fill(0);
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var i;
                r = a.GetPiece(t, e);
                r && (i = t * MatchThreeGameplayDefine_1.COLS + e; this.U5S[i] = r.Has(1024) ? BoardFillStrategy.J5S : r.Has(2) ? BoardFillStrategy.Z5S : BoardFillStrategy.e6S; this.B5S[i] = r; this.t6S(i, t, e))
            }
    }
    K5S()
    {
        let a;
        do {
            a = !1;
            for (let t = MatchThreeGameplayDefine_1.ROWS - 1; 0 <= t; t--)
                for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) this.U5S[t * MatchThreeGameplayDefine_1.COLS + e] === BoardFillStrategy.i6S && this.r6S(t, e) && (a = !0)
        } while (a)
    }
    r6S(e, t)
    {
        var [a, i] = this.o6S(e, t);
        return 0 <= a ? (this.n6S(a, t, e, t), !0) : a === BoardFillStrategy.s6S ? (this.a6S(e, t), !0) : this.h6S(i + 1, e, t)
    }
    o6S(t, a)
    {
        for (let e = t - 1; 0 <= e; e--) switch (this.U5S[e * MatchThreeGameplayDefine_1.COLS + a])
        {
            case BoardFillStrategy.Z5S:
                return [e, -1];
            case BoardFillStrategy.J5S:
                return [BoardFillStrategy.l6S, e]
        }
        return [BoardFillStrategy.s6S, -1]
    }
    h6S(t, a, i)
    {
        if (!(t <= 0 || a >= MatchThreeGameplayDefine_1.ROWS || a < t))
            for (let e = t; e <= a; e++)
            {
                if (this.U5S[e * MatchThreeGameplayDefine_1.COLS + i] !== BoardFillStrategy.i6S) return !1;
                if (this._6S(e, i, i - 1) || this._6S(e, i, i + 1)) return !0
            }
        return !1
    }
    _6S(e, t, a)
    {
        var i;
        return !(a < 0 || a >= MatchThreeGameplayDefine_1.COLS || (i = (e - 1) * MatchThreeGameplayDefine_1.COLS + a; this.U5S[i] !== BoardFillStrategy.Z5S) || this.U5S[e * MatchThreeGameplayDefine_1.COLS + a] === BoardFillStrategy.i6S || (this.n6S(e - 1, a, e, t), 0))
    }
    n6S(e, t, a, i)
    {
        e = e * MatchThreeGameplayDefine_1.COLS + t;
        t = a * MatchThreeGameplayDefine_1.COLS + i;
        this.U5S[t] = this.U5S[e];
        this.B5S[t] = this.B5S[e];
        this.U5S[e] = BoardFillStrategy.i6S;
        this.B5S[e] = void 0;
        this.u6S(e, t);
        this.t6S(t, a, i)
    }
    a6S(e, t)
    {
        var a = e * MatchThreeGameplayDefine_1.COLS + t;
        this.U5S[a] = BoardFillStrategy.Z5S;
        this.B5S[a] = void 0;
        this.x5S[a] = 0;
        this.t6S(a, -1 - this.q5S[t], t);
        this.q5S[t]++;
        this.t6S(a, e, t)
    }
    Q5S()
    {
        for (let e = 0; e < this.b5S.length; e++) this.b5S[e] = this.U5S[e] !== BoardFillStrategy.i6S && !this.B5S[e]
    }
    t6S(e, t, a)
    {
        var i = e * BoardFillStrategy.G5S;
        let r = this.x5S[e];
        2 <= r && this.O5S[i + r - 1] === a && this.O5S[i + r - 2] === a ? r-- : r >= BoardFillStrategy.G5S && (r = BoardFillStrategy.G5S - 1);
        this.k5S[i + r] = t;
        this.O5S[i + r] = a;
        this.x5S[e] = r + 1
    }
    u6S(t, a)
    {
        var i = this.x5S[t];
        r = BoardFillStrategy.G5S;
        for (let e = 0; e < i; e++) this.k5S[a * r + e] = this.k5S[t * r + e];
        this.O5S[a * r + e] = this.O5S[t * r + e];
        this.x5S[a] = i;
        this.x5S[t] = 0
    }
    X5S(a)
    {
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) a.SetPiece(t, e; this.B5S[t * MatchThreeGameplayDefine_1.COLS + e])
    }
    z5S(i, r, h, s)
    {
        let l = 0;
        for (let a = 0; a < MatchThreeGameplayDefine_1.ROWS; a++)
            for (let t = 0; t < MatchThreeGameplayDefine_1.COLS; t++)
            {
                var o;
                n = a * MatchThreeGameplayDefine_1.COLS + t;
                if (this.U5S[n] !== BoardFillStrategy.i6S)
                {
                    let e = this.B5S[n];
                    e || (o = this.D5S[n] ? this.A5S[n] : this.c6S(); e = i.RentPiece(o); i.SetPiece(a, t, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Refill] 新子入场", ["Pos", `(${a},${t})`], ["Type", o], ["FromRow";
this.k5S[n * BoardFillStrategy.G5S]], ["保底定色";
this.D5S[n]]));
                    this.x5S[n] <= 1 || (this.d6S(n, e, h), r.add(t), a > l && (l = a), a !== MatchThreeGameplayDefine_1.ROWS - 1) || s.includes(t) || s.push(t)
                }
            }
        return l
    }
    d6S(t, a, i)
    {
        var r = t * BoardFillStrategy.G5S;
        for (let e = 1; e < this.x5S[t]; e++) i.push(new Jobs_1.PieceMoveEvent(this.O5S[r + e - 1]; this.O5S[r + e]; this.k5S[r + e - 1]; this.k5S[r + e], a))
    }
    Y5S(e)
    {
        var t = 0 === this.P5S.Next(2);
        a = 0 === this.P5S.Next(2);
        i = 0 === this.P5S.Next(2);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[TryPitySeed] 行为树遍历", ["PriorityHorizontal", t], ["OuterReverse", a], ["InnerReverse", i]);
        this.m6S(e, t, a, i) || this.m6S(e, !t, a, i) || Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[TryPitySeed] 本次无可凑三连的落点，退化随机（保底状态保持，后续重试）")
    }
    m6S(t, a, i, r)
    {
        var h = a ? MatchThreeGameplayDefine_1.ROWS : MatchThreeGameplayDefine_1.COLS;
        s = a ? MatchThreeGameplayDefine_1.COLS : MatchThreeGameplayDefine_1.ROWS;
        for (let e = 0; e < h; e++)
        {
            var l = i ? h - 1 - e : e;
            for (let e = 0; e < s; e++)
            {
                var o = r ? s - 1 - e : e;
                if (this.g6S(t, a ? l : o, a ? o : l, a)) return !0
            }
        }
        return !1
    }
    g6S(e, t, a, i)
    {
        var r = t * MatchThreeGameplayDefine_1.COLS + a;
        if (this.b5S[r] && !this.D5S[r])
            for (const h of this.V5S)
                if (this.w5S.WouldFormLineAt(e, t, a, h, i)) return this.A5S[r] = h;
        this.D5S[r] = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[TrySeedCell] 保底摆三连选色", ["Pos", `(${t},${a})`], ["Color", h], ["Horizontal", i]), !0;
        return !1
    }
    c6S()
    {
        return this.V5S[this.P5S.Next(this.V5S.length)]
    }
}(exports.BoardFillStrategy = BoardFillStrategy).i6S = 0;
BoardFillStrategy.J5S = 1;
BoardFillStrategy.e6S = 2;
BoardFillStrategy.Z5S = 3;
BoardFillStrategy.G5S = 6;
BoardFillStrategy.l6S = -1;
BoardFillStrategy.s6S = -2;
//# sourceMappingURL=BoardFillStrategy.js.map
