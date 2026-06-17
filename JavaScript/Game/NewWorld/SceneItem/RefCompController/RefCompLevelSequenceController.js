"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RefCompLevelSequenceController = exports.SplineConstrainedDragSequenceProgressController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    Queue_1 = require("../../../../Core/Container/Queue"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    IAction_1 = require("../../../../UniverseEditor/Interface/IAction"),
    GlobalData_1 = require("../../../GlobalData"),
    SimpleLevelSequenceActor_1 = require("../../../LevelGamePlay/StaticScene/SimpleLevelSequenceActor"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RefCompControllerBase_1 = require("./RefCompControllerBase"),
    RefCompDefine_1 = require("./RefCompDefine");
class SplineConstrainedDragSequenceProgressController {
    constructor() {
        this.$vn = void 0, this.Gzp = 0, this.Ozp = 0, this._$0 = !1, this.OnSequenceLoaded = (e, t) => {
            var o, i;
            e?.IsValid() ? (UE.MovieSceneSequenceExtensions.SetEvaluationType(e, 1), this.$vn ? this.$vn
                    .SetSequenceData(e) : this.$vn = new SimpleLevelSequenceActor_1.default(e), this.$vn
                    .UpdateSettings(!0), this.$vn.SetOriginTransform(), (e = this.$vn.GetPlayer())
                    ?.IsValid() && (i = e.GetStartTime(), o = e.GetEndTime(), this.Ozp = (i.Time.FrameNumber
                            .Value + i.Time.SubFrame) * i.Rate.Denominator / i.Rate.Numerator, i = (o.Time
                            .FrameNumber.Value + o.Time.SubFrame) * o.Rate.Denominator / o.Rate.Numerator, this
                        .Gzp = i - this.Ozp, this._$0 || (ModelManager_1.ModelManager.SplineConstrainedDragModel
                            .AcquireForbidEvalDisable(), this._$0 = !0), e.Play(), e.SetPlayRate(0))) : Log_1
                .Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                    "[SplineConstrainedDragSequenceProgressController] Sequence 加载失败", ["Path", t])
        }
    }
    SetSequenceProgress(e) {
        var t;
        !this.$vn || !(t = this.$vn.GetPlayer())
            ?.IsValid() || this.Gzp <= 0 || (e = Math.max(0, Math.min(1, e)), e = this.Ozp + e * this.Gzp, e =
                new UE.MovieSceneSequencePlaybackParams(new UE.FrameTime, e, "", 1, 1), t.SetPlaybackPosition(e))
    }
    Destroy() {
        this.$vn && this.$vn.Clear(), this.$vn = void 0, this._$0 && (ModelManager_1.ModelManager
            .SplineConstrainedDragModel.ReleaseForbidEvalDisable(), this._$0 = !1)
    }
}
exports.SplineConstrainedDragSequenceProgressController = SplineConstrainedDragSequenceProgressController;
class ResourceLoadCallbackHandle {
    constructor(e, t) {
        this.Path = e, this.Callback = t, this.ResourceSystemId = ResourceSystem_1.ResourceSystem.InvalidId, this
            .Asset = void 0, this.LoadAsyncFinished = !1
    }
}
class RefCompLevelSequenceController extends RefCompControllerBase_1.RefCompControllerBase {
        constructor() {
            super(...arguments), this.Type = 0, this.aRl = void 0, this.SimpleSequenceActor = void 0, this
                .NextSequenceJumpToEnd = !0, this.O2_ = void 0
        }
        OnStart() {
            this.aRl = this.Entity.GetComponent(178)
        }
        OnEnd() {
            for (; this.O2_ && !this.O2_.Empty;) {
                var e = this.O2_.Pop();
                e && !e.LoadAsyncFinished && e.ResourceSystemId !== ResourceSystem_1.ResourceSystem.InvalidId && (
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39,
                        "[SceneItemReference] OnEnd时清理仍在等待的资源加载", ["PbDataId", this.PbDataId], ["ResourceId", e
                            .ResourceSystemId
                        ], ["ResourcePath", e.Path]), ResourceSystem_1.ResourceSystem.CancelAsyncLoad(e
                        .ResourceSystemId))
            }
            this.SimpleSequenceActor && this.SimpleSequenceActor.Clear()
        }
        OnActorRemove() {
            this.NextSequenceJumpToEnd = !0, this.SimpleSequenceActor?.Clear(), this.SimpleSequenceActor = void 0
        }
        HandleSequence(t) {
            t.LevelSequencePath && "None" !== t.LevelSequencePath || Log_1.Log.CheckError() && Log_1.Log.Error(
                "Interaction", 7, "LevelSequence");
            const o = this.NextSequenceJumpToEnd;
            let e = void 0,
                i = void 0,
                r = void 0;
            i = t.Intro ? 0 === t.Intro?.Type ? (e = t.Intro, new RefCompDefine_1.TransitStruct(0, e.Duration && 0 <
                    e.Duration ? e.Duration : 0, 0, 0, !0)) : (e = t.Intro, new RefCompDefine_1.TransitStruct(1, e
                    .Duration && 0 < e.Duration ? e.Duration : 0, e.FadeIn && 0 < e.FadeIn.Duration ? e.FadeIn
                    .Duration : 1, e.FadeOut && 0 < e.FadeOut.Duration ? e.FadeOut.Duration : 1, !0, e.Mask)) :
                new RefCompDefine_1.TransitStruct(0, 0, 0, 0, !1), r = t.Outro ? 0 === t.Outro?.Type ? (e = t.Outro,
                    new RefCompDefine_1.TransitStruct(0, e.Duration && 0 < e.Duration ? e.Duration : 0, 0, 0, !0)) :
                (e = t.Outro, new RefCompDefine_1.TransitStruct(1, e.Duration && 0 < e.Duration ? e.Duration : 0, e
                    .FadeIn && 0 < e.FadeIn.Duration ? e.FadeIn.Duration : 1, e.FadeOut && 0 < e.FadeOut
                    .Duration ? e.FadeOut.Duration : 1, !0, e.Mask)) : new RefCompDefine_1.TransitStruct(0, 0, 0, 0,
                    !1);
            const s = new RefCompDefine_1.PlayRateStruct(Math.abs(t.Rate ?? 1), 0, t.RateEase?.Duration);
            switch (t.RateEase?.Type) {
                case IAction_1.EEaseType.Transient:
                    s.EaseType = 0, s.EaseDuration = 0;
                    break;
                case IAction_1.EEaseType.InOutCubic:
                    s.EaseType = 3, s.EaseExponent = 3;
                    break;
                case IAction_1.EEaseType.OutQuart:
                    s.EaseType = 2, s.EaseExponent = 4;
                    break;
                case IAction_1.EEaseType.OutSine:
                    s.EaseType = 5;
                    break;
                default:
                    IAction_1.EEaseType.Linear;
                    s.EaseType = 0
            }
            this.G2_(t.LevelSequencePath, UE.LevelSequence, e => {
                if (e?.IsValid()) {
                    switch (this.SimpleSequenceActor ? this.SimpleSequenceActor.SetSequenceData(e) : this
                        .SimpleSequenceActor = new SimpleLevelSequenceActor_1.default(e), this
                        .SimpleSequenceActor.UpdateSettings(t.KeepUI), this.SimpleSequenceActor
                        .SetCanPlayInLoading(!0 === t.IsPlayOnTeleport), t.IsEnableCenterOffset && this
                        .SimpleSequenceActor.SetOriginTransform(), t.Mark && 0 < t.Mark.length ? (this.aRl
                            ?.OnSequencePlayToMark(t.Mark, this.SimpleSequenceActor.GetCurrentFrame(), o, t
                                .LevelSequencePath), this.SimpleSequenceActor.AddOnPauseCallback(this.aRl
                                ?.OnSequencePaused)) : t.LoopRange?.LeftMark && this.SimpleSequenceActor
                        .PlayToMark(t.LoopRange.LeftMark, i, r, s, o), RefCompLevelSequenceController.MJ
                        .Start(), RefCompDefine_1.PrePhysicsSequenceConfig.Check(t.LevelSequencePath) && UE
                        .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                            "Animation.ForbiddenEvaluateTwice 0"), t.PlayMode) {
                        case "shortestPath":
                            this.SimpleSequenceActor.PlayToMarkByCheckWay(t.Mark, i, r, s, o);
                            break;
                        case "instant":
                            this.SimpleSequenceActor.PlayToMark(t.Mark, i, r, s, !0);
                            break;
                        case "loop":
                            t.LoopRange ? this.SimpleSequenceActor.PlayLoopBetweenMarks(t.LoopRange, (t
                                .Rate ?? 1) < 0, i, r, s, o) : this.SimpleSequenceActor.PlayLoop((t
                                .Rate ?? 1) < 0, -1, i, r, s);
                            break;
                        default:
                            this.SimpleSequenceActor.PlayToMark(t.Mark, i, r, s, o)
                    }
                    RefCompDefine_1.PrePhysicsSequenceConfig.Check(t.LevelSequencePath) && UE
                        .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                            "Animation.ForbiddenEvaluateTwice 1"), RefCompLevelSequenceController.MJ.Stop()
                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7,
                    "此LevelEvent只能配置在SceneActorRefComponent中")
            })
        }
        G2_(e, t, o, i = 100) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39, "[SceneItemReference] 通过保序回调的方式异步加载资源：开始加载",
                ["PbDataId", this.PbDataId], ["Path", e]), this.O2_ || (this.O2_ = new Queue_1.Queue);
            const r = new ResourceLoadCallbackHandle(e, o);
            return this.O2_.Push(r), r.ResourceSystemId = ResourceSystem_1.ResourceSystem.LoadAsync(e, t, e => {
                this.F2_(r, e)
            }, i), r.ResourceSystemId
        }
        F2_(e, t) {
            for (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39,
                    "[SceneItemReference] 通过保序回调的方式异步加载资源：加载完成", ["PbDataId", this.PbDataId], ["Path", e.Path]), e
                .Asset = t, e.LoadAsyncFinished = !0; this.O2_ && !this.O2_.Empty && this.O2_.Front
                ?.LoadAsyncFinished;) {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39,
                    "[SceneItemReference] 通过保序回调的方式异步加载资源：执行回调", ["PbDataId", this.PbDataId], ["Path", e.Path]);
                const o = this.O2_.Pop();
                RefCompDefine_1.PrePhysicsSequenceConfig.Check(o?.Path) ? ControllerHolder_1.ControllerHolder
                    .PlotController.NextAfterTick(() => {
                        o?.Callback?.(o.Asset, o.Path)
                    }) : o?.Callback?.(o.Asset, o.Path)
            }
        }
        ForceSwitchSceneCamera(e) {
            return this.SimpleSequenceActor ? this.SimpleSequenceActor.ForceSwitchSceneCamera(e) : (e && Log_1.Log
                .CheckInfo() && Log_1.Log.Info("SceneGameplay", 45, "时间控制装置启动请求:失败，SimpleSequenceActor为空"), !1)
        }
        OnChangeTimeDilation(e) {
            this.SimpleSequenceActor?.SetTimeDilation(e)
        }
        IsPlaying() {
            return this.SimpleSequenceActor?.IsPlaying() ?? !1
        }
        IsPlayToMarkFinished(e) {
            return !!this.SimpleSequenceActor && void 0 !== (e = this.SimpleSequenceActor.GetMarkValue(e)) && !this
                .IsPlaying() && this.SimpleSequenceActor.GetCurrentFrame() === e
        }
        CreateSequenceProgressController(e) {
            var t;
            if (!StringUtils_1.StringUtils.IsBlank(e) && "None" !== e) return t =
                new SplineConstrainedDragSequenceProgressController, this.G2_(e, UE.LevelSequence, t
                    .OnSequenceLoaded), t;
            Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                "[SplineConstrainedDragSequenceProgressController] Sequence 路径无效", ["Path", e])
        }
    }(exports.RefCompLevelSequenceController = RefCompLevelSequenceController)
    .MJ = Stats_1.Stat.Create("RefCompLevelSequenceController");
//# sourceMappingURL=RefCompLevelSequenceController.js.map
