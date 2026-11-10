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
        this.ZiM = e;
        this.trM = t;
        this.vnM = new Jobs_1.ReshuffleJob;
        this.ynM = [];
        this.LastLayoutFailed = !1;
        this.uV = [];
        this.SnM = [];
        this.RUe = []
    }
    Reshuffle(s)
    {
        this.uV.length = 0;
        this.SnM.length = 0;
        this.LastLayoutFailed = !0;
        for (let t = 0; t < MatchThreeGameplayDefine_1.ROWS; t++)
            for (let e = 0; e < MatchThreeGameplayDefine_1.COLS; e++)
            {
                var h = s.GetPiece(t, e);
                h && MatchThreeGameplayDefine_1.NormalPieceTypes.has(h.Type) && !h.Has(1024) && (this.uV.push(new MatchThreeGameplayDefine_1.GridPosition(t, e)); this.SnM.push(h))
            }
        let e = 0;
        for (; e < Reshuffler.MnM; e++)
            if (this.EnM(s) && this.ZiM.HasAnyValidMove(s))
            {
                this.LastLayoutFailed = !1;
                break
            } if (this.ynM.length = 0; this.LastLayoutFailed)
        {
            for (let e = 0; e < this.uV.length; e++) s.SetPiece(this.uV[e].Row; this.uV[e].Col; this.SnM[e]);
            Log_1.Log.CheckError() && Log_1.Log.Error("MatchThree", 88, "[Reshuffle] 重试耗尽未凑出可玩排布，放弃重排并还原盘面", ["棋子数";
this.SnM.length], ["尝试次数", e])
        }
        else this.ynM.push(this.vnM), Log_1.Log.CheckDebug() && Log_1.Log.Debug("MatchThree", 88, "[Reshuffle] 死盘洗牌重排完成", ["棋子数";
this.SnM.length], ["尝试次数", e + 1], ["RngCalls";
this.trM.Calls]);
        return this.ynM
    }
    EnM(i)
    {
        this.RUe.length = 0;
        this.RUe.push(...this.SnM);
        for (const t of this.uV) i.SetPiece(t.Row, t.Col, void 0);
        let e = !0;
        for (const f of this.uV)
        {
            var r = this.RUe.length;
            o = this.trM.Next(r);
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
        return !h.IsMatchable || !this.ZiM.HasMatchAt(e, t, s, h.Type)
    }
}(exports.Reshuffler = Reshuffler).MnM = 20;
//# sourceMappingURL=Reshuffler.js.map
