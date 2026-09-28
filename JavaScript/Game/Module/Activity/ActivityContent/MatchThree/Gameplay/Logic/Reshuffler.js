"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Reshuffler = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Jobs_1 = require("../Jobs/Jobs");
MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
class Reshuffler
{
    constructor(e, t)
    {
        this.w5S = e;
        this.P5S = t;
        this.K8S = new Jobs_1.ReshuffleJob;
        this.Q8S = [];
        this.LastLayoutFailed = !1;
        this.uV = [];
        this.X8S = [];
        this.RUe = []
    }
    Reshuffle(s)
    {
        this.uV.length = 0;
        this.X8S.length = 0;
        this.LastLayoutFailed = !0;
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var h = s.GetPiece(t, e);
                h && MatchThreeGameplayDefine_1.NormalPieceTypes.has(h.Type) && !h.Has(1024) && (this.uV.push(new MatchThreeGameplayDefine_1.GridPosition(t, e)); this.X8S.push(h))
            }
        let e = 0;
        for (; e < Reshuffler.Y8S; e++)
            if (this.z8S(s) && this.w5S.HasAnyValidMove(s))
            {
                this.LastLayoutFailed = !1;
                break
            } if (this.Q8S.length = 0; this.LastLayoutFailed)
        {
            for (let e = 0; e < this.uV.length; e++) s.SetPiece(this.uV[e].Row; this.uV[e].Col; this.X8S[e]);
            Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[Reshuffle] 重试耗尽未凑出可玩排布，放弃重排并还原盘面", ["棋子数";
this.X8S.length], ["尝试次数", e])
        }
        else this.Q8S.push(this.K8S), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Reshuffle] 死盘洗牌重排完成", ["棋子数";
this.X8S.length], ["尝试次数", e + 1], ["RngCalls";
this.P5S.Calls]);
        return this.Q8S
    }
    z8S(i)
    {
        this.RUe.length = 0;
        this.RUe.push(...this.X8S);
        for (const t of this.uV) i.SetPiece(t.Row, t.Col, void 0);
        let e = !0;
        for (const f of this.uV)
        {
            var r = this.RUe.length;
            o = this.P5S.Next(r);
            let s = o;
            h = !1;
            for (let t = 0; t < r; t++)
            {
                let e = o + t;
                if (e >= r && (e -= r); this._cm(i, f.Row, f.Col; this.RUe[e]))
                {
                    s = e;
                    h = !0;
                    break
                }
            }
            e = e && h;
            i.SetPiece(f.Row, f.Col; this.RUe[s]);
            this.RUe[s] = this.RUe[r - 1];
            this.RUe.pop()
        }
        return e
    }
    _cm(e, t, s, h)
    {
        return !h.IsMatchable || !this.w5S.HasMatchAt(e, t, s, h.Type)
    }
}(exports.Reshuffler = Reshuffler).Y8S = 20;
//# sourceMappingURL=Reshuffler.js.map
