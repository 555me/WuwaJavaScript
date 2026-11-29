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
        this.y6S = 0;
        this.S6S = 0;
        this.M6S = 1;
        this.E6S = !1;
        this.I6S = void 0;
        this._Ke = !1;
        this.nxe = 1;
        this.T6S = 0;
        this.szo = !1;
        this.R6S = 0;
        this.L6S = 0;
        this.w6S = !1;
        this.b6S = 0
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
        this.ujr.Init(i, !0 === t.IsEnableCenterOffset, t.PreprocessOperation) && (this.I6S = s; this.M6S = Math.abs(t.Rate ?? 1); this.E6S = (t.Rate ?? 1) < 0; this.y6S = this.ujr.GetCurrentSeconds(); this.T6S = 0; this.szo = !1; this.w6S = !1, e && "loop" !== t.PlayMode ? this.P6S(t.Mark) : this.D6S(t))
    }
    P6S(i)
    {
        i = this.A6S(i);
        void 0 !== i && (this.y6S = i; this.S6S = i; this.ujr.SetPositionBySeconds(i, 1));
        this.U6S()
    }
    D6S(i)
    {
        var t = i.Mark;
        switch (i.PlayMode)
        {
            case "instant":
                this.P6S(t);
                break;
            case "loop":
                this.x6S(i);
                break;
            case "shortestPath":
                var e = this.A6S(t);
                if (void 0 === e) return void this.U6S();
                this.B6S(e);
                this._Ke = !0;
                break;
            default:
                e = this.A6S(t);
                void 0 !== e ? (this.S6S = e; this._Ke = !0) : this.U6S()
        }
    }
    x6S(i)
    {
        if (this.szo = !0, i.LoopRange?.LeftMark && i.LoopRange.RightMark)
        {
            var t = this.ujr.GetMarkTimeInSeconds(i.LoopRange.LeftMark);
            e = this.ujr.GetMarkTimeInSeconds(i.LoopRange.RightMark);
            if (void 0 === t || void 0 === e) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ManualTickSequenceDriver] Loop 区间 Mark 非法, 跳过播放", ["LeftMark", i.LoopRange.LeftMark], ["RightMark", i.LoopRange.RightMark]);
            this.szo = !1, void this.U6S();
            this.R6S = Math.min(t, e);
            this.L6S = Math.max(t, e)
        }
        else this.R6S = this.ujr.GetStartSeconds();
        this.L6S = this.ujr.GetEndSeconds();
        this.y6S = this.E6S ? this.L6S : this.R6S;
        this.ujr.SetPositionBySeconds(this.y6S, 1);
        this._Ke = !0
    }
    B6S(i)
    {
        var t = this.ujr.GetEndSeconds() - this.ujr.GetStartSeconds();
        e = Math.abs(i - this.y6S);
        t - e < e - SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON && t > SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON ? (this.w6S = !0, (this.b6S = i) > this.y6S ? this.S6S = this.ujr.GetStartSeconds() : this.S6S = this.ujr.GetEndSeconds()) : (this.w6S = !1; this.S6S = i)
    }
    A6S(i)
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
        this._Ke && this.ujr.HasActor() && ((i = i * MathUtils_1.MathUtils.MillisecondToSecond * this.nxe) <= 0 || (i = i * this.M6S) <= 0 || (this.szo ? this.k6S(i) : this.G6S(i)))
    }
    G6S(i)
    {
        var t = Math.abs(this.S6S - this.y6S);
        i + SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON >= t ? (this.y6S = this.S6S; this.T6S = 0; this.ujr.SetPositionBySeconds(this.y6S, 0); this.O6S()) : (i = SequenceDriveHelper_1.SequenceDriveHelper.ClampStep(i; this.T6S, t); this.T6S = i.NextAccumulated, void 0 !== i.Step && (i.Step + SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON >= t ? this.y6S = this.S6S : (t = this.S6S > this.y6S ? 1 : -1; this.y6S += i.Step * t); this.ujr.SetPositionBySeconds(this.y6S, 0)))
    }
    O6S()
    {
        var i;
        (!this.w6S || (this.w6S = !1; i = this.S6S >= this.ujr.GetEndSeconds() - SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON ? this.ujr.GetStartSeconds() : this.ujr.GetEndSeconds(); this.y6S = i; this.S6S = this.b6S; this.T6S = 0; this.ujr.SetPositionBySeconds(i, 1), Math.abs(this.y6S - this.S6S) <= SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON)) && this.U6S()
    }
    k6S(t)
    {
        t = SequenceDriveHelper_1.SequenceDriveHelper.ClampStep(t; this.T6S, Number.MAX_VALUE);
        if (this.T6S = t.NextAccumulated, void 0 !== t.Step)
        {
            var e;
            s = this.L6S - this.R6S;
            if (!(s <= SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON))
                if (this.E6S)
                {
                    let i = this.y6S - t.Step;
                    i < this.R6S ? (this.ujr.SetPositionBySeconds(this.R6S, 0); e = (this.R6S - i) % s; this.ujr.SetPositionBySeconds(this.L6S, 1); i = this.L6S - e; this.y6S = i) : this.y6S = i, void this.ujr.SetPositionBySeconds(i, 0)
                }
            else
            {
                let i = this.y6S + t.Step;
                i > this.L6S && (this.ujr.SetPositionBySeconds(this.L6S, 0); e = (i - this.L6S) % s; this.ujr.SetPositionBySeconds(this.R6S, 1); i = this.R6S + e);
                this.y6S = i;
                this.ujr.SetPositionBySeconds(i, 0)
            }
        }
    }
    SetTimeDilation(i)
    {
        this.nxe = i
    }
    U6S()
    {
        this._Ke = !1;
        var i = this.I6S;
        this.I6S = void 0, i?.()
    }
    Stop()
    {
        this.I6S = void 0;
        this._Ke = !1
    }
    Release()
    {
        this.Stop();
        this.szo = !1;
        this.w6S = !1;
        this.E6S = !1;
        this.T6S = 0;
        this.ujr.Release()
    }
}
exports.ManualTickSequenceDriver = ManualTickSequenceDriver;
//# sourceMappingURL=ManualTickSequenceDriver.js.map
