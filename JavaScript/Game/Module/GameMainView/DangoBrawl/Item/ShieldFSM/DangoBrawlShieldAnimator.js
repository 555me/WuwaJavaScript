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
        this.DaM = void 0;
        this.AaM = void 0;
        this._cu = 0;
        this.le = 0;
        this.sor = 0;
        this.ac = 0;
        this.UaM = 0;
        this.BaM = void 0;
        this.Dlu = i =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] OnSeqEnd", ["sequenceName", i], ["PlayingSeq";
this.BaM ?? "null"], ["State";
this.ac]);
            i === this.BaM && (this.BaM = void 0; 4 === this.ac && this.DaM?.SetUIActive(!1); this.ac = 0; this.xaM())
        };
        this.ujr = new LevelSequencePlayer_1.LevelSequencePlayer(i);
        this.ujr.BindSequenceCloseEvent(this.Dlu);
        this.DaM = t;
        this.AaM = e;
        this._cu = s
    }
    Init(i)
    {
        this.le = this.sor = i;
        this.ac = 0;
        this.BaM = void 0;
        this.AaM?.SetText("" + i);
        this.DaM?.SetUIActive(0 !== i)
    }
    SetShield(i)
    {
        this.sor = i;
        this.AaM?.SetText("" + i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] SetShield", ["shield", i], ["Current";
this.le], ["State";
this.ac]);
        this.xaM()
    }
    Tick()
    {
        this.xaM()
    }
    Clear()
    {
        this.ujr.Clear()
    }
    xaM()
    {
        if (this.sor !== this.le)
        {
            var i = Time_1.Time.Now;
            t = DangoBrawlShieldAnimator.kaM(this.le; this.sor);
            switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] Drive", ["Current";
this.le], ["Target";
this.sor], ["State";
this.ac], ["desired", t], ["elapsed", i - this.UaM], ["Delay";
this._cu], ["PlayingSeq";
this.BaM ?? "null"]); this.ac)
            {
                case 0:
                    this.S9e(t, i);
                    break;
                case 2:
                case 3:
                    t === this.ac ? this.le = this.sor : this.S9e(t, i);
                    break;
                case 1:
                    4 === t ? i - this.UaM >= this._cu ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] Start->Close 打断播Close", ["elapsed", i - this.UaM], ["Delay";
this._cu]); this.S9e(4, i)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] Start->Close 延迟未到, 等Tick", ["elapsed", i - this.UaM], ["Delay";
this._cu]) : this.le = this.sor;
                    break;
                case 4:
                    i - this.UaM >= this._cu && this.S9e(t, i)
            }
        }
    }
    S9e(i, t)
    {
        void 0 !== this.BaM && this.ujr.StopSequenceByKey(this.BaM, !1);
        this.ac = i;
        this.le = 4 === i ? 0 : this.sor, 1 !== i && 4 !== i || (this.UaM = t);
        1 === i && this.DaM?.SetUIActive(!0);
        this.BaM = DangoBrawlShieldAnimator.GaM(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] Play", ["next", i], ["seq";
this.BaM], ["Current";
this.le], ["Target";
this.sor]);
        this.ujr.PlaySequencePurely(this.BaM)
    }
    static kaM(i, t)
    {
        return 0 === i ? 1 : 0 === t ? 4 : i < t ? 2 : 3
    }
    static GaM(i)
    {
        return 1 === (i = i) ? DangoBrawlShieldAnimator.OaM : 4 === i ? DangoBrawlShieldAnimator.qaM : 2 === i ? DangoBrawlShieldAnimator.FaM : 3 === i ? DangoBrawlShieldAnimator.NaM : ""
    }
}(exports.DangoBrawlShieldAnimator = DangoBrawlShieldAnimator).OaM = "ShieldStart";
DangoBrawlShieldAnimator.qaM = "ShieldClose";
DangoBrawlShieldAnimator.FaM = "ShieldUp";
DangoBrawlShieldAnimator.NaM = "ShieldDown";
//# sourceMappingURL=DangoBrawlShieldAnimator.js.map
