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
        this.ZiM = e;
        this.erM = t;
        this.trM = a;
        this.irM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.rrM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.orM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(5);
        this.nrM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(0);
        this.srM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(void 0);
        this.arM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(0);
        this.hrM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS * BoardFillStrategy.lrM).fill(0);
        this._rM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS * BoardFillStrategy.lrM).fill(0);
        this.urM = new Array(MatchThreeGameplayDefine_1.COLS).fill(0);
        this.crM = [5, 6, 7, 8, 9];
        this.Au0 = !1;
        this.cqv = [];
        this.drM = 0;
        this.mrM = this.crM
    }
    grM()
    {
        if (!this.Au0)
            if (this.Au0 = !0; this.erM && 0 !== this.erM.length)
            {
                var e = [];
                for (const i of this.erM)
                {
                    var t;
                    a = MatchThreeConfig_1.MatchThreeConfig.GetFillRulesConfig(i);
                    a ? a.Count <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "填充规则 Count 非法（须 >0），跳过该档", ["Id", i], ["Count", a.Count]) : (t = 0 < a.Pool.length ? a.Pool.map(e => e) : this.crM, e.push(new FillRule(a.Count, a.EliminateProbability, a.RandomProbability, t))) : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "填充规则配置缺失: MatchThreeFillRules", ["Id", i])
                }
                e.sort((e, t) => e.Count - t.Count);
                this.cqv = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[EnsureConfigLoaded] 填充规则加载", ["配置档数";
this.erM.length], ["有效档数";
this.cqv.length])
            }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[EnsureConfigLoaded] 本关未配置填充规则，保底关闭（纯随机五色）")
    }
    frM()
    {
        for (let e = this.cqv.length - 1; 0 <= e; e--)
            if (this.drM >= this.cqv[e].Count) return e;
        return -1
    }
    NotifyTurnResolved(e)
    {
        this.drM = e ? 0 : this.drM + 1;
        this.grM();
        var t = this.frM();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[NotifyTurnResolved] 回合连锁计数", ["HadCascade", e], ["NoCascadeStreak";
this.drM], ["命中档Count", 0 <= t ? this.cqv[t].Count : 0])
    }
    Reset()
    {
        this.drM = 0;
        this.mrM = this.crM
    }
    CrM(e)
    {
        var t = e.EliminateProb + e.RandomProb;
        return 0 < t && this.trM.NextDouble() * t < e.EliminateProb
    }
    RefillDirtyColumns(e, t, a, i)
    {
        this.grM();
        this.rrM.fill(!1);
        this.urM.fill(0);
        this.prM(e);
        this.vrM();
        this.yrM();
        this.SrM(e);
        var r = this.frM();
        e = (this.mrM = 0 <= r ? this.cqv[r].Pool : this.crM, 0 <= r && this.CrM(this.cqv[r]) && this.MrM(e); this.ErM(e, t, a, i));
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RefillDirtyColumns] 填充完成", ["落点列", t.size], ["Move数", a.length], ["MaxDirtyRow", e], ["命中档", 0 <= r ? this.cqv[r].Count : 0], ["池大小";
this.mrM.length]), e
    }
    prM(a)
    {
        this.nrM.fill(0);
        this.srM.fill(void 0);
        this.arM.fill(0);
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var i;
                r = a.GetPiece(t, e);
                r && (i = t * MatchThreeGameplayDefine_1.COLS + e; this.nrM[i] = r.Has(1024) ? BoardFillStrategy.IrM : r.Has(2) ? BoardFillStrategy.TrM : BoardFillStrategy.RrM; this.srM[i] = r; this.wrM(i, t, e))
            }
    }
    vrM()
    {
        let a;
        do {
            a = !1;
            for (let t = MatchThreeGameplayDefine_1.ROWS - 1; 0 <= t; t--)
                for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) this.nrM[t * MatchThreeGameplayDefine_1.COLS + e] === BoardFillStrategy.LrM && this.PrM(t, e) && (a = !0)
        } while (a)
    }
    PrM(e, t)
    {
        var [a, i] = this.brM(e, t);
        return 0 <= a ? (this.DrM(a, t, e, t), !0) : a === BoardFillStrategy.ArM ? (this.UrM(e, t), !0) : this.BrM(i + 1, e, t)
    }
    brM(t, a)
    {
        for (let e = t - 1; 0 <= e; e--) switch (this.nrM[e * MatchThreeGameplayDefine_1.COLS + a])
        {
            case BoardFillStrategy.TrM:
                return [e, -1];
            case BoardFillStrategy.IrM:
                return [BoardFillStrategy.xrM, e]
        }
        return [BoardFillStrategy.ArM, -1]
    }
    BrM(t, a, i)
    {
        if (!(t <= 0 || a >= MatchThreeGameplayDefine_1.ROWS || a < t))
            for (let e = t; e <= a; e++)
            {
                if (this.nrM[e * MatchThreeGameplayDefine_1.COLS + i] !== BoardFillStrategy.LrM) return !1;
                if (this.krM(e, i, i - 1) || this.krM(e, i, i + 1)) return !0
            }
        return !1
    }
    krM(e, t, a)
    {
        var i;
        return !(a < 0 || a >= MatchThreeGameplayDefine_1.COLS || (i = (e - 1) * MatchThreeGameplayDefine_1.COLS + a; this.nrM[i] !== BoardFillStrategy.TrM) || this.nrM[e * MatchThreeGameplayDefine_1.COLS + a] === BoardFillStrategy.LrM || (this.DrM(e - 1, a, e, t), 0))
    }
    DrM(e, t, a, i)
    {
        e = e * MatchThreeGameplayDefine_1.COLS + t;
        t = a * MatchThreeGameplayDefine_1.COLS + i;
        this.nrM[t] = this.nrM[e];
        this.srM[t] = this.srM[e];
        this.nrM[e] = BoardFillStrategy.LrM;
        this.srM[e] = void 0;
        this.GrM(e, t);
        this.wrM(t, a, i)
    }
    UrM(e, t)
    {
        var a = e * MatchThreeGameplayDefine_1.COLS + t;
        this.nrM[a] = BoardFillStrategy.TrM;
        this.srM[a] = void 0;
        this.arM[a] = 0;
        this.wrM(a, -1 - this.urM[t], t);
        this.urM[t]++;
        this.wrM(a, e, t)
    }
    yrM()
    {
        for (let e = 0; e < this.irM.length; e++) this.irM[e] = this.nrM[e] !== BoardFillStrategy.LrM && !this.srM[e]
    }
    wrM(e, t, a)
    {
        var i = e * BoardFillStrategy.lrM;
        let r = this.arM[e];
        2 <= r && this._rM[i + r - 1] === a && this._rM[i + r - 2] === a ? r-- : r >= BoardFillStrategy.lrM && (r = BoardFillStrategy.lrM - 1);
        this.hrM[i + r] = t;
        this._rM[i + r] = a;
        this.arM[e] = r + 1
    }
    GrM(t, a)
    {
        var i = this.arM[t];
        r = BoardFillStrategy.lrM;
        for (let e = 0; e < i; e++) this.hrM[a * r + e] = this.hrM[t * r + e];
        this._rM[a * r + e] = this._rM[t * r + e];
        this.arM[a] = i;
        this.arM[t] = 0
    }
    SrM(a)
    {
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) a.SetPiece(t, e; this.srM[t * MatchThreeGameplayDefine_1.COLS + e])
    }
    ErM(i, r, h, s)
    {
        let l = 0;
        for (let a = 0; a < MatchThreeGameplayDefine_1.ROWS; a++)
            for (let t = 0; t < MatchThreeGameplayDefine_1.COLS; t++)
            {
                var o;
                n = a * MatchThreeGameplayDefine_1.COLS + t;
                if (this.nrM[n] !== BoardFillStrategy.LrM)
                {
                    let e = this.srM[n];
                    e || (o = this.rrM[n] ? this.orM[n] : this.OrM(); e = i.RentPiece(o); i.SetPiece(a, t, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Refill] 新子入场", ["Pos", `(${a},${t})`], ["Type", o], ["FromRow";
this.hrM[n * BoardFillStrategy.lrM]], ["保底定色";
this.rrM[n]]));
                    this.arM[n] <= 1 || (this.qrM(n, e, h), r.add(t), a > l && (l = a), a !== MatchThreeGameplayDefine_1.ROWS - 1) || s.includes(t) || s.push(t)
                }
            }
        return l
    }
    qrM(t, a, i)
    {
        var r = t * BoardFillStrategy.lrM;
        for (let e = 1; e < this.arM[t]; e++) i.push(new Jobs_1.PieceMoveEvent(this._rM[r + e - 1]; this._rM[r + e]; this.hrM[r + e - 1]; this.hrM[r + e], a))
    }
    MrM(e)
    {
        var t = 0 === this.trM.Next(2);
        a = 0 === this.trM.Next(2);
        i = 0 === this.trM.Next(2);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[TryPitySeed] 行为树遍历", ["PriorityHorizontal", t], ["OuterReverse", a], ["InnerReverse", i]);
        this.FrM(e, t, a, i) || this.FrM(e, !t, a, i) || Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[TryPitySeed] 本次无可凑三连的落点，退化随机（保底状态保持，后续重试）")
    }
    FrM(t, a, i, r)
    {
        var h = a ? MatchThreeGameplayDefine_1.ROWS : MatchThreeGameplayDefine_1.COLS;
        s = a ? MatchThreeGameplayDefine_1.COLS : MatchThreeGameplayDefine_1.ROWS;
        for (let e = 0; e < h; e++)
        {
            var l = i ? h - 1 - e : e;
            for (let e = 0; e < s; e++)
            {
                var o = r ? s - 1 - e : e;
                if (this.NrM(t, a ? l : o, a ? o : l, a)) return !0
            }
        }
        return !1
    }
    NrM(e, t, a, i)
    {
        var r = t * MatchThreeGameplayDefine_1.COLS + a;
        if (this.irM[r] && !this.rrM[r])
            for (const h of this.mrM)
                if (this.ZiM.WouldFormLineAt(e, t, a, h, i)) return this.orM[r] = h;
        this.rrM[r] = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[TrySeedCell] 保底摆三连选色", ["Pos", `(${t},${a})`], ["Color", h], ["Horizontal", i]), !0;
        return !1
    }
    OrM()
    {
        return this.mrM[this.trM.Next(this.mrM.length)]
    }
}(exports.BoardFillStrategy = BoardFillStrategy).LrM = 0;
BoardFillStrategy.IrM = 1;
BoardFillStrategy.RrM = 2;
BoardFillStrategy.TrM = 3;
BoardFillStrategy.lrM = 6;
BoardFillStrategy.xrM = -1;
BoardFillStrategy.ArM = -2;
//# sourceMappingURL=BoardFillStrategy.js.map
