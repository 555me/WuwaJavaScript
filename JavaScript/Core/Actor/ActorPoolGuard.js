"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActorPoolGuard = void 0;
const UE = require("ue");
Log_1 = require("../Common/Log");
class ActorPoolGuard
{
    static CleanActorBeforeEnPool(e, o)
    {
        if (o) o(e);
        else if (e instanceof UE.LevelSequenceActor) this.ClearSequenceActor(e);
        else
        {
            e.D_K2_SetActorTransform(new UE.TransformDouble, !1, void 0, !0), UE.KuroActorManager.ClearAcquiredComponents(e), UE.KuroActorManager.ResetDelegates(e), e.K2_DetachFromActor();
            e.SetActorHiddenInGame(!0);
            var r = e.K2_GetComponentsByClass(UE.ActorComponent.StaticClass());
            for (let o = 0; o < r.Num(); o++) r.Get(o).IsValid() ? UE.KuroActorManager.UnregisterComponent(r.Get(o)) : Log_1.Log.CheckError() && Log_1.Log.Error("Log", 94, "ActorPoolGuard.CleanActorBeforeEnPool: component is invalid", ["actor";
e.GetName()]);
            e.SetActorTickEnabled(!1);
            e.SetActorEnableCollision(!1)
        }
        return !0
    }
    static PrepareActorBeforeDePool(o)
    {
        return !!UE.KuroActorManager.ResetActorToDefault(o) && (o.SetActorEnableCollision(!0), UE.KuroActorManager.ResetUberGraph(o), !0)
    }
    static ClearSequenceActor(o)
    {
        o.PlaybackSettings = new UE.MovieSceneSequencePlaybackSettings, o.ResetBindings(), o.SequencePlayer.OnFinished.Clear(), o.SequencePlayer.OnPlay.Clear(), o.SequencePlayer.OnStop.Clear(), o.SequencePlayer.OnPause.Clear(), o.SequencePlayer.OnPlayReverse.Clear(), o.SequencePlayer.OnCameraCut.Clear();
        o.bOverrideInstanceData = !1;
        var e = o.DefaultInstanceData;
        e && (e.TransformOrigin = new UE.Transform; e.TransformOriginActor = void 0);
        o.SetSequence(UE.KuroActorManager.GetDummySequence())
    }
}
exports.ActorPoolGuard = ActorPoolGuard;
//# sourceMappingURL=ActorPoolGuard.js.map
