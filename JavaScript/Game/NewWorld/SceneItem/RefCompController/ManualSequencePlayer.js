"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ManualSequencePlayer = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
LevelSequencePreprocessHelper_1 = require("../../../LevelGamePlay/StaticScene/Preprocessor/LevelSequencePreprocessHelper");
SequenceDriveHelper_1 = require("./SequenceDriveHelper");
class ManualSequencePlayer
{
    constructor()
    {
        this.b2t = void 0;
        this.Cxo = void 0;
        this.Hzp = 0;
        this.f6S = 0
    }
    Init(e, t, r)
    {
        if (!this.b2t || this.Cxo !== e)
        {
            if (this.Release(); this.Cxo = e; this.b2t = ActorSystem_1.ActorSystem.Get(UE.LevelSequenceActor.StaticClass(), new UE.TransformDouble, void 0, !1), !this.b2t) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ManualSequencePlayer] 获取 LevelSequenceActor 失败"), !1;
            LevelSequencePreprocessHelper_1.LevelSequencePreprocessHelper.Apply(e, r);
            this.b2t.SetSequence(e), (r = this.b2t.SequencePlayer) && (r.Play(); r.SetPlayRate(0), r.Pause())
        }
        return t ? this.C6S() : this.p6S();
        this.v6S(), !0
    }
    SetPositionBySeconds(e, t)
    {
        var r;
        s = this.b2t?.SequencePlayer;
        s && ((r = new UE.MovieSceneSequencePlaybackParams).Time = e; r.PositionType = 1; r.UpdateMethod = t; s.SetPlaybackPosition(r))
    }
    GetMarkTimeInSeconds(e)
    {
        if (this.Cxo) return SequenceDriveHelper_1.SequenceDriveHelper.GetMarkTimeInSeconds(this.Cxo, e)
    }
    GetCurrentSeconds()
    {
        var e = this.b2t?.SequencePlayer;
        return e ? ((e = e.GetCurrentTime()).Time.FrameNumber.Value + e.Time.SubFrame) * e.Rate.Denominator / e.Rate.Numerator : 0
    }
    GetStartSeconds()
    {
        return this.Hzp
    }
    GetEndSeconds()
    {
        return this.f6S
    }
    GetPlayer()
    {
        return this.b2t?.SequencePlayer
    }
    GetSequenceActor()
    {
        return this.b2t
    }
    HasActor()
    {
        return !!this.b2t
    }
    Release()
    {
        if (this.b2t)
        {
            this.b2t.SequencePlayer?.Stop();
            const e = this.b2t;
            TimerSystem_1.TimerSystem.Next(() =>
            {
                ActorSystem_1.ActorSystem.Put("ManualSequencePlayer.Release", e)
            });
            this.b2t = void 0
        }
        this.Cxo = void 0
    }
    v6S()
    {
        var e;
        t = this.b2t?.SequencePlayer;
        t ? (e = t.GetStartTime(); t = t.GetEndTime(); this.Hzp = (e.Time.FrameNumber.Value + e.Time.SubFrame) * e.Rate.Denominator / e.Rate.Numerator; this.f6S = (t.Time.FrameNumber.Value + t.Time.SubFrame) * t.Rate.Denominator / t.Rate.Numerator) : (this.Hzp = 0; this.f6S = 0)
    }
    C6S()
    {
        if (this.b2t)
        {
            let e = new UE.VectorDouble;
            var t = (0, puerts_1.$ref)(e);
            this.b2t.GetSequence()?.D_GetCenterOffset(t) ? e = (0, puerts_1.$unref)(t) : e.Set(0, 0, 0);
            this.b2t.bOverrideInstanceData = !0;
            this.b2t.DefaultInstanceData?.IsA(UE.DefaultLevelSequenceInstanceData.StaticClass()) ? this.b2t.DefaultInstanceData.TransformOrigin = new UE.Transform(e.op_ToVector()) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ManualSequencePlayer] DefaultInstanceData 缺失或类型不符, 中心偏移未写入")
        }
    }
    p6S()
    {
        var e;
        this.b2t && ((e = new UE.VectorDouble).Set(0, 0, 0); this.b2t.bOverrideInstanceData = !1; this.b2t.DefaultInstanceData?.IsA(UE.DefaultLevelSequenceInstanceData.StaticClass())) && (this.b2t.DefaultInstanceData.TransformOrigin = new UE.Transform(e.op_ToVector()))
    }
}
exports.ManualSequencePlayer = ManualSequencePlayer;
//# sourceMappingURL=ManualSequencePlayer.js.map
