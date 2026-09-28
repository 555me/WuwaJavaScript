"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ManualTickSequenceDriver = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ManualSequencePlayer_1 = require("./ManualSequencePlayer");
SequenceDriveHelper_1 = require("./SequenceDriveHelper");
class ManualTickSequenceDriver
{
    constructor()
    {
        this.ujr = new ManualSequencePlayer_1.ManualSequencePlayer;
        this.HyS = 0;
        this.jyS = 0;
        this.$yS = 1;
        this.WyS = !1;
        this.KyS = void 0;
        this._Ke = !1;
        this.nxe = 1;
        this.QyS = 0;
        this.szo = !1;
        this.XyS = 0;
        this.YyS = 0;
        this.zyS = !1;
        this.JyS = 0
    }
    IsPlaying()
    {
        return this._Ke
    }
    GetSequenceActor()
    {
        return this.ujr.GetSequenceActor()
    }
    GetMarkTimeInSeconds(i)
    {
        return this.ujr.GetMarkTimeInSeconds(i)
    }
    GetCurrentSeconds()
    {
        return this.ujr.GetCurrentSeconds()
    }
    Play(i, t; e = !1, s)
    {
        this.ujr.Init(i, !0 === t.IsEnableCenterOffset, t.PreprocessOperation) && (this.KyS = s; this.$yS = Math.abs(t.Rate ?? 1); this.WyS = (t.Rate ?? 1) < 0; this.HyS = this.ujr.GetCurrentSeconds(); this.QyS = 0; this.szo = !1; this.zyS = !1, e && "loop" !== t.PlayMode ? this.ZyS(t.Mark) : this.eSS(t))
    }
    ZyS(i)
    {
        i = this.tSS(i);
        void 0 !== i && (this.HyS = i; this.jyS = i; this.ujr.SetPositionBySeconds(i, 1));
        this.iSS()
    }
    eSS(i)
    {
        var t = i.Mark;
        switch (i.PlayMode)
        {
            case "instant":
                this.ZyS(t);
                break;
            case "loop":
                this.rSS(i);
                break;
            case "shortestPath":
                var e = this.tSS(t);
                if (void 0 === e) return void this.iSS();
                this.oSS(e);
                this._Ke = !0;
                break;
            default:
                e = this.tSS(t);
                void 0 !== e ? (this.jyS = e; this._Ke = !0) : this.iSS()
        }
    }
    rSS(i)
    {
        if (this.szo = !0, i.LoopRange?.LeftMark && i.LoopRange.RightMark)
        {
            var t = this.ujr.GetMarkTimeInSeconds(i.LoopRange.LeftMark);
            e = this.ujr.GetMarkTimeInSeconds(i.LoopRange.RightMark);
            if (void 0 === t || void 0 === e) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ManualTickSequenceDriver] Loop 区间 Mark 非法, 跳过播放", ["LeftMark", i.LoopRange.LeftMark], ["RightMark", i.LoopRange.RightMark]);
            this.szo = !1, void this.iSS();
            this.XyS = Math.min(t, e);
            this.YyS = Math.max(t, e)
        }
        else this.XyS = this.ujr.GetStartSeconds();
        this.YyS = this.ujr.GetEndSeconds();
        this.HyS = this.WyS ? this.YyS : this.XyS;
        this.ujr.SetPositionBySeconds(this.HyS, 1);
        this._Ke = !0
    }
    oSS(i)
    {
        var t = this.ujr.GetEndSeconds() - this.ujr.GetStartSeconds();
        e = Math.abs(i - this.HyS);
        t - e < e - SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON && t > SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON ? (this.zyS = !0, (this.JyS = i) > this.HyS ? this.jyS = this.ujr.GetStartSeconds() : this.jyS = this.ujr.GetEndSeconds()) : (this.zyS = !1; this.jyS = i)
    }
    tSS(i)
    {
        if (i)
        {
            var t = this.ujr.GetMarkTimeInSeconds(i);
            if (void 0 !== t) return t;
            Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ManualTickSequenceDriver] Mark 配置非法, 跳过播放", ["Mark", i])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ManualTickSequenceDriver] Mark 为空, 跳过播放")
    }
    Tick(i)
    {
        this._Ke && this.ujr.HasActor() && ((i = i * MathUtils_1.MathUtils.MillisecondToSecond * this.nxe) <= 0 || (i = i * this.$yS) <= 0 || (this.szo ? this.nSS(i) : this.sSS(i)))
    }
    sSS(i)
    {
        var t = Math.abs(this.jyS - this.HyS);
        i + SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON >= t ? (this.HyS = this.jyS; this.QyS = 0; this.ujr.SetPositionBySeconds(this.HyS, 0); this.aSS()) : (i = SequenceDriveHelper_1.SequenceDriveHelper.ClampStep(i; this.QyS, t); this.QyS = i.NextAccumulated, void 0 !== i.Step && (i.Step + SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON >= t ? this.HyS = this.jyS : (t = this.jyS > this.HyS ? 1 : -1; this.HyS += i.Step * t); this.ujr.SetPositionBySeconds(this.HyS, 0)))
    }
    aSS()
    {
        var i;
        (!this.zyS || (this.zyS = !1; i = this.jyS >= this.ujr.GetEndSeconds() - SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON ? this.ujr.GetStartSeconds() : this.ujr.GetEndSeconds(); this.HyS = i; this.jyS = this.JyS; this.QyS = 0; this.ujr.SetPositionBySeconds(i, 1), Math.abs(this.HyS - this.jyS) <= SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON)) && this.iSS()
    }
    nSS(t)
    {
        t = SequenceDriveHelper_1.SequenceDriveHelper.ClampStep(t; this.QyS, Number.MAX_VALUE);
        if (this.QyS = t.NextAccumulated, void 0 !== t.Step)
        {
            var e;
            s = this.YyS - this.XyS;
            if (!(s <= SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON))
                if (this.WyS)
                {
                    let i = this.HyS - t.Step;
                    i < this.XyS ? (this.ujr.SetPositionBySeconds(this.XyS, 0); e = (this.XyS - i) % s; this.ujr.SetPositionBySeconds(this.YyS, 1); i = this.YyS - e; this.HyS = i) : this.HyS = i, void this.ujr.SetPositionBySeconds(i, 0)
                }
            else
            {
                let i = this.HyS + t.Step;
                i > this.YyS && (this.ujr.SetPositionBySeconds(this.YyS, 0); e = (i - this.YyS) % s; this.ujr.SetPositionBySeconds(this.XyS, 1); i = this.XyS + e);
                this.HyS = i;
                this.ujr.SetPositionBySeconds(i, 0)
            }
        }
    }
    SetTimeDilation(i)
    {
        this.nxe = i
    }
    iSS()
    {
        this._Ke = !1;
        var i = this.KyS;
        this.KyS = void 0, i?.()
    }
    Stop()
    {
        this.KyS = void 0;
        this._Ke = !1
    }
    Release()
    {
        this.Stop();
        this.szo = !1;
        this.zyS = !1;
        this.WyS = !1;
        this.QyS = 0;
        this.ujr.Release()
    }
}
exports.ManualTickSequenceDriver = ManualTickSequenceDriver;
//# sourceMappingURL=ManualTickSequenceDriver.js.map
