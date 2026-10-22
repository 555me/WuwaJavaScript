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
        this.JEM = void 0;
        this.ZEM = void 0;
        this._cu = 0;
        this.le = 0;
        this.sor = 0;
        this.ac = 0;
        this.eIM = 0;
        this.tIM = void 0;
        this.Dlu = i =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] OnSeqEnd", ["sequenceName", i], ["PlayingSeq";
this.tIM ?? "null"], ["State";
this.ac]);
            i === this.tIM && (this.tIM = void 0; 4 === this.ac && this.JEM?.SetUIActive(!1); this.ac = 0; this.iIM())
        };
        this.ujr = new LevelSequencePlayer_1.LevelSequencePlayer(i);
        this.ujr.BindSequenceCloseEvent(this.Dlu);
        this.JEM = t;
        this.ZEM = e;
        this._cu = s
    }
    Init(i)
    {
        this.le = this.sor = i;
        this.ac = 0;
        this.tIM = void 0;
        this.ZEM?.SetText("" + i);
        this.JEM?.SetUIActive(0 !== i)
    }
    SetShield(i)
    {
        this.sor = i;
        this.ZEM?.SetText("" + i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] SetShield", ["shield", i], ["Current";
this.le], ["State";
this.ac]);
        this.iIM()
    }
    Tick()
    {
        this.iIM()
    }
    Clear()
    {
        this.ujr.Clear()
    }
    iIM()
    {
        if (this.sor !== this.le)
        {
            var i = Time_1.Time.Now;
            t = DangoBrawlShieldAnimator.rIM(this.le; this.sor);
            switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] Drive", ["Current";
this.le], ["Target";
this.sor], ["State";
this.ac], ["desired", t], ["elapsed", i - this.eIM], ["Delay";
this._cu], ["PlayingSeq";
this.tIM ?? "null"]); this.ac)
            {
                case 0:
                    this.S9e(t, i);
                    break;
                case 2:
                case 3:
                    t === this.ac ? this.le = this.sor : this.S9e(t, i);
                    break;
                case 1:
                    4 === t ? i - this.eIM >= this._cu ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] Start->Close 打断播Close", ["elapsed", i - this.eIM], ["Delay";
this._cu]); this.S9e(4, i)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] Start->Close 延迟未到, 等Tick", ["elapsed", i - this.eIM], ["Delay";
this._cu]) : this.le = this.sor;
                    break;
                case 4:
                    i - this.eIM >= this._cu && this.S9e(t, i)
            }
        }
    }
    S9e(i, t)
    {
        void 0 !== this.tIM && this.ujr.StopSequenceByKey(this.tIM, !1);
        this.ac = i;
        this.le = 4 === i ? 0 : this.sor, 1 !== i && 4 !== i || (this.eIM = t);
        1 === i && this.JEM?.SetUIActive(!0);
        this.tIM = DangoBrawlShieldAnimator.oIM(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoShieldDebug] Play", ["next", i], ["seq";
this.tIM], ["Current";
this.le], ["Target";
this.sor]);
        this.ujr.PlaySequencePurely(this.tIM)
    }
    static rIM(i, t)
    {
        return 0 === i ? 1 : 0 === t ? 4 : i < t ? 2 : 3
    }
    static oIM(i)
    {
        return 1 === (i = i) ? DangoBrawlShieldAnimator.nIM : 4 === i ? DangoBrawlShieldAnimator.sIM : 2 === i ? DangoBrawlShieldAnimator.aIM : 3 === i ? DangoBrawlShieldAnimator.hIM : ""
    }
}(exports.DangoBrawlShieldAnimator = DangoBrawlShieldAnimator).nIM = "ShieldStart";
DangoBrawlShieldAnimator.sIM = "ShieldClose";
DangoBrawlShieldAnimator.aIM = "ShieldUp";
DangoBrawlShieldAnimator.hIM = "ShieldDown";
//# sourceMappingURL=DangoBrawlShieldAnimator.js.map
