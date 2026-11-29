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
        this.iCM = e;
        this.rCM = t;
        this.oCM = a;
        this.nCM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.sCM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(!1);
        this.aCM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(5);
        this.hCM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(0);
        this.lCM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(void 0);
        this._CM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS).fill(0);
        this.uCM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS * BoardFillStrategy.cCM).fill(0);
        this.dCM = new Array(MatchThreeGameplayDefine_1.ROWS * MatchThreeGameplayDefine_1.COLS * BoardFillStrategy.cCM).fill(0);
        this.mCM = new Array(MatchThreeGameplayDefine_1.COLS).fill(0);
        this.gCM = [5, 6, 7, 8, 9];
        this.Au0 = !1;
        this.cqv = [];
        this.fCM = 0;
        this.CCM = this.gCM
    }
    pCM()
    {
        if (!this.Au0)
            if (this.Au0 = !0; this.rCM && 0 !== this.rCM.length)
            {
                var e = [];
                for (const i of this.rCM)
                {
                    var t;
                    a = MatchThreeConfig_1.MatchThreeConfig.GetFillRulesConfig(i);
                    a ? a.Count <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "填充规则 Count 非法（须 >0），跳过该档", ["Id", i], ["Count", a.Count]) : (t = 0 < a.Pool.length ? a.Pool.map(e => e) : this.gCM, e.push(new FillRule(a.Count, a.EliminateProbability, a.RandomProbability, t))) : Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "填充规则配置缺失: MatchThreeFillRules", ["Id", i])
                }
                e.sort((e, t) => e.Count - t.Count);
                this.cqv = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[EnsureConfigLoaded] 填充规则加载", ["配置档数";
this.rCM.length], ["有效档数";
this.cqv.length])
            }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[EnsureConfigLoaded] 本关未配置填充规则，保底关闭（纯随机五色）")
    }
    vCM()
    {
        for (let e = this.cqv.length - 1; 0 <= e; e--)
            if (this.fCM >= this.cqv[e].Count) return e;
        return -1
    }
    NotifyTurnResolved(e)
    {
        this.fCM = e ? 0 : this.fCM + 1;
        this.pCM();
        var t = this.vCM();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[NotifyTurnResolved] 回合连锁计数", ["HadCascade", e], ["NoCascadeStreak";
this.fCM], ["命中档Count", 0 <= t ? this.cqv[t].Count : 0])
    }
    Reset()
    {
        this.fCM = 0;
        this.CCM = this.gCM
    }
    yCM(e)
    {
        var t = e.EliminateProb + e.RandomProb;
        return 0 < t && this.oCM.NextDouble() * t < e.EliminateProb
    }
    RefillDirtyColumns(e, t, a, i)
    {
        this.pCM();
        this.sCM.fill(!1);
        this.mCM.fill(0);
        this.SCM(e);
        this.MCM();
        this.ECM();
        this.ICM(e);
        var r = this.vCM();
        e = (this.CCM = 0 <= r ? this.cqv[r].Pool : this.gCM, 0 <= r && this.yCM(this.cqv[r]) && this.TCM(e); this.RCM(e, t, a, i));
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[RefillDirtyColumns] 填充完成", ["落点列", t.size], ["Move数", a.length], ["MaxDirtyRow", e], ["命中档", 0 <= r ? this.cqv[r].Count : 0], ["池大小";
this.CCM.length]), e
    }
    SCM(a)
    {
        this.hCM.fill(0);
        this.lCM.fill(void 0);
        this._CM.fill(0);
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var i;
                r = a.GetPiece(t, e);
                r && (i = t * MatchThreeGameplayDefine_1.COLS + e; this.hCM[i] = r.Has(1024) ? BoardFillStrategy.wCM : r.Has(2) ? BoardFillStrategy.LCM : BoardFillStrategy.PCM; this.lCM[i] = r; this.bCM(i, t, e))
            }
    }
    MCM()
    {
        let a;
        do {
            a = !1;
            for (let t = MatchThreeGameplayDefine_1.ROWS - 1; 0 <= t; t--)
                for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) this.hCM[t * MatchThreeGameplayDefine_1.COLS + e] === BoardFillStrategy.DCM && this.ACM(t, e) && (a = !0)
        } while (a)
    }
    ACM(e, t)
    {
        var [a, i] = this.UCM(e, t);
        return 0 <= a ? (this.BCM(a, t, e, t), !0) : a === BoardFillStrategy.xCM ? (this.kCM(e, t), !0) : this.GCM(i + 1, e, t)
    }
    UCM(t, a)
    {
        for (let e = t - 1; 0 <= e; e--) switch (this.hCM[e * MatchThreeGameplayDefine_1.COLS + a])
        {
            case BoardFillStrategy.LCM:
                return [e, -1];
            case BoardFillStrategy.wCM:
                return [BoardFillStrategy.OCM, e]
        }
        return [BoardFillStrategy.xCM, -1]
    }
    GCM(t, a, i)
    {
        if (!(t <= 0 || a >= MatchThreeGameplayDefine_1.ROWS || a < t))
            for (let e = t; e <= a; e++)
            {
                if (this.hCM[e * MatchThreeGameplayDefine_1.COLS + i] !== BoardFillStrategy.DCM) return !1;
                if (this.qCM(e, i, i - 1) || this.qCM(e, i, i + 1)) return !0
            }
        return !1
    }
    qCM(e, t, a)
    {
        var i;
        return !(a < 0 || a >= MatchThreeGameplayDefine_1.COLS || (i = (e - 1) * MatchThreeGameplayDefine_1.COLS + a; this.hCM[i] !== BoardFillStrategy.LCM) || this.hCM[e * MatchThreeGameplayDefine_1.COLS + a] === BoardFillStrategy.DCM || (this.BCM(e - 1, a, e, t), 0))
    }
    BCM(e, t, a, i)
    {
        e = e * MatchThreeGameplayDefine_1.COLS + t;
        t = a * MatchThreeGameplayDefine_1.COLS + i;
        this.hCM[t] = this.hCM[e];
        this.lCM[t] = this.lCM[e];
        this.hCM[e] = BoardFillStrategy.DCM;
        this.lCM[e] = void 0;
        this.FCM(e, t);
        this.bCM(t, a, i)
    }
    kCM(e, t)
    {
        var a = e * MatchThreeGameplayDefine_1.COLS + t;
        this.hCM[a] = BoardFillStrategy.LCM;
        this.lCM[a] = void 0;
        this._CM[a] = 0;
        this.bCM(a, -1 - this.mCM[t], t);
        this.mCM[t]++;
        this.bCM(a, e, t)
    }
    ECM()
    {
        for (let e = 0; e < this.nCM.length; e++) this.nCM[e] = this.hCM[e] !== BoardFillStrategy.DCM && !this.lCM[e]
    }
    bCM(e, t, a)
    {
        var i = e * BoardFillStrategy.cCM;
        let r = this._CM[e];
        2 <= r && this.dCM[i + r - 1] === a && this.dCM[i + r - 2] === a ? r-- : r >= BoardFillStrategy.cCM && (r = BoardFillStrategy.cCM - 1);
        this.uCM[i + r] = t;
        this.dCM[i + r] = a;
        this._CM[e] = r + 1
    }
    FCM(t, a)
    {
        var i = this._CM[t];
        r = BoardFillStrategy.cCM;
        for (let e = 0; e < i; e++) this.uCM[a * r + e] = this.uCM[t * r + e];
        this.dCM[a * r + e] = this.dCM[t * r + e];
        this._CM[a] = i;
        this._CM[t] = 0
    }
    ICM(a)
    {
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++) a.SetPiece(t, e; this.lCM[t * MatchThreeGameplayDefine_1.COLS + e])
    }
    RCM(i, r, h, s)
    {
        let l = 0;
        for (let a = 0; a < MatchThreeGameplayDefine_1.ROWS; a++)
            for (let t = 0; t < MatchThreeGameplayDefine_1.COLS; t++)
            {
                var o;
                n = a * MatchThreeGameplayDefine_1.COLS + t;
                if (this.hCM[n] !== BoardFillStrategy.DCM)
                {
                    let e = this.lCM[n];
                    e || (o = this.sCM[n] ? this.aCM[n] : this.NCM(); e = i.RentPiece(o); i.SetPiece(a, t, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Refill] 新子入场", ["Pos", `(${a},${t})`], ["Type", o], ["FromRow";
this.uCM[n * BoardFillStrategy.cCM]], ["保底定色";
this.sCM[n]]));
                    this._CM[n] <= 1 || (this.VCM(n, e, h), r.add(t), a > l && (l = a), a !== MatchThreeGameplayDefine_1.ROWS - 1) || s.includes(t) || s.push(t)
                }
            }
        return l
    }
    VCM(t, a, i)
    {
        var r = t * BoardFillStrategy.cCM;
        for (let e = 1; e < this._CM[t]; e++) i.push(new Jobs_1.PieceMoveEvent(this.dCM[r + e - 1]; this.dCM[r + e]; this.uCM[r + e - 1]; this.uCM[r + e], a))
    }
    TCM(e)
    {
        var t = 0 === this.oCM.Next(2);
        a = 0 === this.oCM.Next(2);
        i = 0 === this.oCM.Next(2);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[TryPitySeed] 行为树遍历", ["PriorityHorizontal", t], ["OuterReverse", a], ["InnerReverse", i]);
        this.HCM(e, t, a, i) || this.HCM(e, !t, a, i) || Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[TryPitySeed] 本次无可凑三连的落点，退化随机（保底状态保持，后续重试）")
    }
    HCM(t, a, i, r)
    {
        var h = a ? MatchThreeGameplayDefine_1.ROWS : MatchThreeGameplayDefine_1.COLS;
        s = a ? MatchThreeGameplayDefine_1.COLS : MatchThreeGameplayDefine_1.ROWS;
        for (let e = 0; e < h; e++)
        {
            var l = i ? h - 1 - e : e;
            for (let e = 0; e < s; e++)
            {
                var o = r ? s - 1 - e : e;
                if (this.jCM(t, a ? l : o, a ? o : l, a)) return !0
            }
        }
        return !1
    }
    jCM(e, t, a, i)
    {
        var r = t * MatchThreeGameplayDefine_1.COLS + a;
        if (this.nCM[r] && !this.sCM[r])
            for (const h of this.CCM)
                if (this.iCM.WouldFormLineAt(e, t, a, h, i)) return this.aCM[r] = h;
        this.sCM[r] = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[TrySeedCell] 保底摆三连选色", ["Pos", `(${t},${a})`], ["Color", h], ["Horizontal", i]), !0;
        return !1
    }
    NCM()
    {
        return this.CCM[this.oCM.Next(this.CCM.length)]
    }
}(exports.BoardFillStrategy = BoardFillStrategy).DCM = 0;
BoardFillStrategy.wCM = 1;
BoardFillStrategy.PCM = 2;
BoardFillStrategy.LCM = 3;
BoardFillStrategy.cCM = 6;
BoardFillStrategy.OCM = -1;
BoardFillStrategy.xCM = -2;
//# sourceMappingURL=BoardFillStrategy.js.map
