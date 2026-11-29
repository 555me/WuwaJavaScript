"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlShieldAnimator = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../Core/Common/Time");
LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
class DangoBrawlShieldAnimator
{
    constructor(i, t, e, s)
    {
        this.ujr = void 0;
        this.rOM = void 0;
        this.oOM = void 0;
        this._cu = 0;
        this.le = 0;
        this.sor = 0;
        this.ac = 0;
        this.nOM = 0;
        this.sOM = void 0;
        this.Dlu = i =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] OnSeqEnd", ["sequenceName", i], ["PlayingSeq";
this.sOM ?? "null"], ["State";
this.ac]);
            i === this.sOM && (this.sOM = void 0; 4 === this.ac && this.rOM?.SetUIActive(!1); this.ac = 0; this.aOM())
        };
        this.ujr = new LevelSequencePlayer_1.LevelSequencePlayer(i);
        this.ujr.BindSequenceCloseEvent(this.Dlu);
        this.rOM = t;
        this.oOM = e;
        this._cu = s
    }
    Init(i)
    {
        this.le = this.sor = i;
        this.ac = 0;
        this.sOM = void 0;
        this.oOM?.SetText("" + i);
        this.rOM?.SetUIActive(0 !== i)
    }
    SetShield(i)
    {
        this.sor = i;
        this.oOM?.SetText("" + i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] SetShield", ["shield", i], ["Current";
this.le], ["State";
this.ac]);
        this.aOM()
    }
    Tick()
    {
        this.aOM()
    }
    Clear()
    {
        this.ujr.Clear()
    }
    aOM()
    {
        if (this.sor !== this.le)
        {
            var i = Time_1.Time.Now;
            t = DangoBrawlShieldAnimator.hOM(this.le; this.sor);
            switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] Drive", ["Current";
this.le], ["Target";
this.sor], ["State";
this.ac], ["desired", t], ["elapsed", i - this.nOM], ["Delay";
this._cu], ["PlayingSeq";
this.sOM ?? "null"]); this.ac)
            {
                case 0:
                    this.S9e(t, i);
                    break;
                case 2:
                case 3:
                    t === this.ac ? this.le = this.sor : this.S9e(t, i);
                    break;
                case 1:
                    4 === t ? i - this.nOM >= this._cu ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] Start->Close 打断播Close", ["elapsed", i - this.nOM], ["Delay";
this._cu]); this.S9e(4, i)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] Start->Close 延迟未到, 等Tick", ["elapsed", i - this.nOM], ["Delay";
this._cu]) : this.le = this.sor;
                    break;
                case 4:
                    i - this.nOM >= this._cu && this.S9e(t, i)
            }
        }
    }
    S9e(i, t)
    {
        void 0 !== this.sOM && this.ujr.StopSequenceByKey(this.sOM, !1);
        this.ac = i;
        this.le = 4 === i ? 0 : this.sor, 1 !== i && 4 !== i || (this.nOM = t);
        1 === i && this.rOM?.SetUIActive(!0);
        this.sOM = DangoBrawlShieldAnimator.lOM(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] Play", ["next", i], ["seq";
this.sOM], ["Current";
this.le], ["Target";
this.sor]);
        this.ujr.PlaySequencePurely(this.sOM)
    }
    static hOM(i, t)
    {
        return 0 === i ? 1 : 0 === t ? 4 : i < t ? 2 : 3
    }
    static lOM(i)
    {
        return 1 === (i = i) ? DangoBrawlShieldAnimator._OM : 4 === i ? DangoBrawlShieldAnimator.uOM : 2 === i ? DangoBrawlShieldAnimator.cOM : 3 === i ? DangoBrawlShieldAnimator.dOM : ""
    }
}(exports.DangoBrawlShieldAnimator = DangoBrawlShieldAnimator)._OM = "ShieldStart";
DangoBrawlShieldAnimator.uOM = "ShieldClose";
DangoBrawlShieldAnimator.cOM = "ShieldUp";
DangoBrawlShieldAnimator.dOM = "ShieldDown";
//# sourceMappingURL=DangoBrawlShieldAnimator.js.map
