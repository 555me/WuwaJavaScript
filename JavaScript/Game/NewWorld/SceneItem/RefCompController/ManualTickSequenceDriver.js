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
        this.RBS = 0;
        this.LBS = 0;
        this.wBS = 1;
        this.bBS = !1;
        this.PBS = void 0;
        this._Ke = !1;
        this.nxe = 1;
        this.ABS = 0;
        this.szo = !1;
        this.DBS = 0;
        this.UBS = 0;
        this.xBS = !1;
        this.BBS = 0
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
        this.ujr.Init(i, !0 === t.IsEnableCenterOffset, t.PreprocessOperation) && (this.PBS = s; this.wBS = Math.abs(t.Rate ?? 1); this.bBS = (t.Rate ?? 1) < 0; this.RBS = this.ujr.GetCurrentSeconds(); this.ABS = 0; this.szo = !1; this.xBS = !1, e && "loop" !== t.PlayMode ? this.kBS(t.Mark) : this.GBS(t))
    }
    kBS(i)
    {
        i = this.OBS(i);
        void 0 !== i && (this.RBS = i; this.LBS = i; this.ujr.SetPositionBySeconds(i, 1));
        this.qBS()
    }
    GBS(i)
    {
        var t = i.Mark;
        switch (i.PlayMode)
        {
            case "instant":
                this.kBS(t);
                break;
            case "loop":
                this.FBS(i);
                break;
            case "shortestPath":
                var e = this.OBS(t);
                if (void 0 === e) return void this.qBS();
                this.NBS(e);
                this._Ke = !0;
                break;
            default:
                e = this.OBS(t);
                void 0 !== e ? (this.LBS = e; this._Ke = !0) : this.qBS()
        }
    }
    FBS(i)
    {
        if (this.szo = !0, i.LoopRange?.LeftMark && i.LoopRange.RightMark)
        {
            var t = this.ujr.GetMarkTimeInSeconds(i.LoopRange.LeftMark);
            e = this.ujr.GetMarkTimeInSeconds(i.LoopRange.RightMark);
            if (void 0 === t || void 0 === e) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ManualTickSequenceDriver] Loop 区间 Mark 非法, 跳过播放", ["LeftMark", i.LoopRange.LeftMark], ["RightMark", i.LoopRange.RightMark]);
            this.szo = !1, void this.qBS();
            this.DBS = Math.min(t, e);
            this.UBS = Math.max(t, e)
        }
        else this.DBS = this.ujr.GetStartSeconds();
        this.UBS = this.ujr.GetEndSeconds();
        this.RBS = this.bBS ? this.UBS : this.DBS;
        this.ujr.SetPositionBySeconds(this.RBS, 1);
        this._Ke = !0
    }
    NBS(i)
    {
        var t = this.ujr.GetEndSeconds() - this.ujr.GetStartSeconds();
        e = Math.abs(i - this.RBS);
        t - e < e - SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON && t > SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON ? (this.xBS = !0, (this.BBS = i) > this.RBS ? this.LBS = this.ujr.GetStartSeconds() : this.LBS = this.ujr.GetEndSeconds()) : (this.xBS = !1; this.LBS = i)
    }
    OBS(i)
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
        this._Ke && this.ujr.HasActor() && ((i = i * MathUtils_1.MathUtils.MillisecondToSecond * this.nxe) <= 0 || (i = i * this.wBS) <= 0 || (this.szo ? this.VBS(i) : this.HBS(i)))
    }
    HBS(i)
    {
        var t = Math.abs(this.LBS - this.RBS);
        i + SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON >= t ? (this.RBS = this.LBS; this.ABS = 0; this.ujr.SetPositionBySeconds(this.RBS, 0); this.jBS()) : (i = SequenceDriveHelper_1.SequenceDriveHelper.ClampStep(i; this.ABS, t); this.ABS = i.NextAccumulated, void 0 !== i.Step && (i.Step + SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON >= t ? this.RBS = this.LBS : (t = this.LBS > this.RBS ? 1 : -1; this.RBS += i.Step * t); this.ujr.SetPositionBySeconds(this.RBS, 0)))
    }
    jBS()
    {
        var i;
        (!this.xBS || (this.xBS = !1; i = this.LBS >= this.ujr.GetEndSeconds() - SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON ? this.ujr.GetStartSeconds() : this.ujr.GetEndSeconds(); this.RBS = i; this.LBS = this.BBS; this.ABS = 0; this.ujr.SetPositionBySeconds(i, 1), Math.abs(this.RBS - this.LBS) <= SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON)) && this.qBS()
    }
    VBS(t)
    {
        t = SequenceDriveHelper_1.SequenceDriveHelper.ClampStep(t; this.ABS, Number.MAX_VALUE);
        if (this.ABS = t.NextAccumulated, void 0 !== t.Step)
        {
            var e;
            s = this.UBS - this.DBS;
            if (!(s <= SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON))
                if (this.bBS)
                {
                    let i = this.RBS - t.Step;
                    i < this.DBS ? (this.ujr.SetPositionBySeconds(this.DBS, 0); e = (this.DBS - i) % s; this.ujr.SetPositionBySeconds(this.UBS, 1); i = this.UBS - e; this.RBS = i) : this.RBS = i, void this.ujr.SetPositionBySeconds(i, 0)
                }
            else
            {
                let i = this.RBS + t.Step;
                i > this.UBS && (this.ujr.SetPositionBySeconds(this.UBS, 0); e = (i - this.UBS) % s; this.ujr.SetPositionBySeconds(this.DBS, 1); i = this.DBS + e);
                this.RBS = i;
                this.ujr.SetPositionBySeconds(i, 0)
            }
        }
    }
    SetTimeDilation(i)
    {
        this.nxe = i
    }
    qBS()
    {
        this._Ke = !1;
        var i = this.PBS;
        this.PBS = void 0, i?.()
    }
    Stop()
    {
        this.PBS = void 0;
        this._Ke = !1
    }
    Release()
    {
        this.Stop();
        this.szo = !1;
        this.xBS = !1;
        this.bBS = !1;
        this.ABS = 0;
        this.ujr.Release()
    }
}
exports.ManualTickSequenceDriver = ManualTickSequenceDriver;
//# sourceMappingURL=ManualTickSequenceDriver.js.map
