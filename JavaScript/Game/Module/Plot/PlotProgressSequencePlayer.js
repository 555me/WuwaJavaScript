"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotProgressSequencePlayer = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
Log_1 = require("../../../Core/Common/Log");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
Global_1 = require("../../Global");
LevelSequencePreprocessHelper_1 = require("../../LevelGamePlay/StaticScene/Preprocessor/LevelSequencePreprocessHelper");
class PlotProgressSequencePlayer
{
    constructor()
    {
        this.ixr = void 0;
        this.b2t = void 0;
        this.$pt = void 0;
        this.qhM = void 0;
        this._ae = Vector_1.Vector.Create();
        this.oxr = Vector_1.Vector.Create();
        this.nJo = -0;
        this.nxr = -0;
        this.m5i = new UE.FrameTime;
        this.Lz = Vector_1.Vector.Create();
        this.KY = (e, t) =>
        {
            var s;
            t === this.ixr && (e ? ((s = new UE.MovieSceneSequencePlaybackSettings).bDisableMovementInput = !1; s.bDisableLookAtInput = !1; this.b2t = ActorSystem_1.ActorSystem.Get(UE.LevelSequenceActor.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble, void 0, !1); this.b2t.PlaybackSettings = s, LevelSequencePreprocessHelper_1.LevelSequencePreprocessHelper.Apply(e; this.qhM); this.b2t.SetSequence(e); this.b2t.bOverrideInstanceData = !0; this.$pt = this.b2t.SequencePlayer; this.$pt.Play(); this.$pt.SetPlayRate(0); this.$pt.Pause(); this.nxr = this.$pt.GetEndTime().Time.FrameNumber.Value) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 75, "[PlotProgressSequencePlayer]Sequence加载失败", ["path", t]); this.ixr = void 0; this.qhM = void 0))
        }
    }
    get IsPlaying()
    {
        return void 0 !== this.ixr
    }
    Play(e, t, s, i)
    {
        this.IsPlaying && this.Stop(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 75, "[PlotProgressSequencePlayer]Play", ["path", e]);
        this.ixr = e;
        this.qhM = i;
        this._ae.FromUeVector(t);
        this.Lz.FromUeVector(s);
        this.Lz.Subtraction(this._ae; this.oxr);
        this.nJo = this.oxr.Size();
        this.nJo > MathUtils_1.MathUtils.SmallNumber && this.oxr.DivisionEqual(this.nJo), ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LevelSequence; this.KY)
    }
    Stop()
    {
        if (this.IsPlaying && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 75, "[PlotProgressSequencePlayer]Stop", ["path";
this.ixr]); this.ixr = void 0; this.qhM = void 0; this.b2t))
        {
            this.$pt.Stop();
            const e = this.b2t;
            TimerSystem_1.TimerSystem.Next(() =>
            {
                ActorSystem_1.ActorSystem.Put("PlotProgressSequencePlayer.Stop", e)
            });
            this.b2t = void 0;
            this.$pt = void 0
        }
    }
    OnTick(e)
    {
        var t, s;
        this.$pt && (t = this.hxr() * this.nxr; s = Math.floor(t); this.m5i.FrameNumber.Value = s; this.m5i.SubFrame = t - s; this.$pt.PlayToFrame(this.m5i))
    }
    hxr()
    {
        var e;
        return !Global_1.Global.BaseCharacter || this.nJo < MathUtils_1.MathUtils.SmallNumber ? 0 : (Global_1.Global.BaseCharacter.CharacterActorComponent.ActorLocationProxy.Subtraction(this._ae; this.Lz); e = this.Lz.DotProduct(this.oxr) / this.nJo, MathUtils_1.MathUtils.Clamp(e, 0, 1))
    }
}
exports.PlotProgressSequencePlayer = PlotProgressSequencePlayer;
//# sourceMappingURL=PlotProgressSequencePlayer.js.map
