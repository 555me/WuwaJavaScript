"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RefCompLevelSequenceController = exports.SplineConstrainedDragSequenceProgressController = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Stats_1 = require("../../../../Core/Common/Stats");
Queue_1 = require("../../../../Core/Container/Queue");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
GlobalData_1 = require("../../../GlobalData");
SimpleLevelSequenceActor_1 = require("../../../LevelGamePlay/StaticScene/SimpleLevelSequenceActor");
LevelSequencePreprocessHelper_1 = require("../../../LevelGamePlay/StaticScene/Preprocessor/LevelSequencePreprocessHelper");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
FloatingSubtitle2dCloseGuard_1 = require("../../../Module/Plot/PlotView/FloatingSubtitle2dCloseGuard");
ComponentForceTickController_1 = require("../../../World/Controller/ComponentForceTickController");
ManualTickSequenceDriver_1 = require("./ManualTickSequenceDriver");
RefCompControllerBase_1 = require("./RefCompControllerBase");
RefCompDefine_1 = require("./RefCompDefine");
SequenceDriveHelper_1 = require("./SequenceDriveHelper");
class SplineConstrainedDragSequenceProgressController
{
    constructor()
    {
        this.$vn = void 0;
        this.Vzp = 0;
        this.Hzp = 0;
        this.yW0 = !1;
        this.OnSequenceLoaded = (e, t) =>
        {
            var i, r;
            e?.IsValid() ? (this.$vn ? this.$vn.SetSequenceData(e) : this.$vn = new SimpleLevelSequenceActor_1.default(e); this.$vn.UpdateSettings(!0); this.$vn.SetOriginTransform(), (e = this.$vn.GetPlayer())?.IsValid() && (r = e.GetStartTime(); i = e.GetEndTime(); this.Hzp = (r.Time.FrameNumber.Value + r.Time.SubFrame) * r.Rate.Denominator / r.Rate.Numerator; r = (i.Time.FrameNumber.Value + i.Time.SubFrame) * i.Rate.Denominator / i.Rate.Numerator; this.Vzp = r - this.Hzp; this.yW0 || (ModelManager_1.ModelManager.SplineConstrainedDragModel.AcquireForbidEvalDisable(); this.yW0 = !0), e.Play(); e.SetPlayRate(0))) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 73, "[SplineConstrainedDragSequenceProgressController] Sequence 加载失败", ["Path", t])
        }
    }
    SetSequenceProgress(e)
    {
        var t;
        !this.$vn || !(t = this.$vn.GetPlayer())?.IsValid() || this.Vzp <= 0 || (e = Math.max(0, Math.min(1, e)); e = this.Hzp + e * this.Vzp; e = new UE.MovieSceneSequencePlaybackParams(new UE.FrameTime, e, "", 1, 1); t.SetPlaybackPosition(e))
    }
    Destroy()
    {
        this.$vn && this.$vn.Clear();
        this.$vn = void 0;
        this.yW0 && (ModelManager_1.ModelManager.SplineConstrainedDragModel.ReleaseForbidEvalDisable(); this.yW0 = !1)
    }
}
exports.SplineConstrainedDragSequenceProgressController = SplineConstrainedDragSequenceProgressController;
class ResourceLoadCallbackHandle
{
    constructor(e, t)
    {
        this.Path = e;
        this.Callback = t;
        this.ResourceSystemId = ResourceSystem_1.ResourceSystem.InvalidId;
        this.Asset = void 0;
        this.LoadAsyncFinished = !1
    }
}
class RefCompLevelSequenceController extends RefCompControllerBase_1.RefCompControllerBase
{
    constructor()
    {
        super(...arguments);
        this.Type = 0;
        this.aRl = void 0;
        this.KTM = new FloatingSubtitle2dCloseGuard_1.FloatingSubtitle2dCloseGuard;
        this.SimpleSequenceActor = void 0;
        this.NextSequenceJumpToEnd = !0;
        this.O2_ = void 0;
        this.hSS = void 0;
        this.lSS = 0;
        this._SS = void 0;
        this.uSS = !1;
        this.cSS = void 0;
        this.dSS = e =>
        {
            this.hSS?.Tick(e)
        }
    }
    OnStart()
    {
        this.aRl = this.Entity.GetComponent(182);
        this._SS = this.Entity.GetComponent(181)
    }
    OnEnd()
    {
        for (this.KTM.Stop(); this.O2_ && !this.O2_.Empty;)
        {
            var e = this.O2_.Pop();
            e && !e.LoadAsyncFinished && e.ResourceSystemId !== ResourceSystem_1.ResourceSystem.InvalidId && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 40, "[SceneItemReference] OnEnd时清理仍在等待的资源加载", ["PbDataId";
this.PbDataId], ["ResourceId", e.ResourceSystemId], ["ResourcePath", e.Path]), ResourceSystem_1.ResourceSystem.CancelAsyncLoad(e.ResourceSystemId))
        }
        this.SimpleSequenceActor && this.SimpleSequenceActor.Clear();
        this.mSS()
    }
    OnActorRemove()
    {
        this.KTM.Stop();
        this.NextSequenceJumpToEnd = !0;
        this.SimpleSequenceActor?.Clear();
        this.SimpleSequenceActor = void 0;
        this.mSS()
    }
    mSS()
    {
        this.lSS += 1;
        this.gSS();
        this.hSS && (this.hSS.Release(); this.hSS = void 0)
    }
    fSS()
    {
        this.uSS || (this._SS ? (ComponentForceTickController_1.ComponentForceTickController.RegisterPreMoveTick(this._SS; this.dSS); this.uSS = !0) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[RefCompLevelSequenceController] 逐帧驱动注册 PreMoveTick 失败,宿主组件为空", ["PbDataId";
this.PbDataId]))
    }
    gSS()
    {
        this.uSS && this._SS && (ComponentForceTickController_1.ComponentForceTickController.UnregisterPreMoveTick(this._SS); this.uSS = !1)
    }
    OnHostEnable()
    {
        !0 === this.hSS?.IsPlaying() && this.fSS()
    }
    OnHostDisable()
    {
        this.gSS()
    }
    HandleSequence(r)
    {
        if (this.KTM.Stop(), r.LevelSequencePath && "None" !== r.LevelSequencePath || Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 7, "LevelSequence"); this.pSS(r))
        {
            const o = this.NextSequenceJumpToEnd;
            let e = void 0;
            t = void 0;
            i = void 0;
            t = r.Intro ? 0 === r.Intro?.Type ? (e = r.Intro, new RefCompDefine_1.TransitStruct(0, e.Duration && 0 < e.Duration ? e.Duration : 0, 0, 0, !0)) : (e = r.Intro, new RefCompDefine_1.TransitStruct(1, e.Duration && 0 < e.Duration ? e.Duration : 0, e.FadeIn && 0 < e.FadeIn.Duration ? e.FadeIn.Duration : 1, e.FadeOut && 0 < e.FadeOut.Duration ? e.FadeOut.Duration : 1, !0, e.Mask)) : new RefCompDefine_1.TransitStruct(0, 0, 0, 0, !1);
            i = r.Outro ? 0 === r.Outro?.Type ? (e = r.Outro, new RefCompDefine_1.TransitStruct(0, e.Duration && 0 < e.Duration ? e.Duration : 0, 0, 0, !0)) : (e = r.Outro, new RefCompDefine_1.TransitStruct(1, e.Duration && 0 < e.Duration ? e.Duration : 0, e.FadeIn && 0 < e.FadeIn.Duration ? e.FadeIn.Duration : 1, e.FadeOut && 0 < e.FadeOut.Duration ? e.FadeOut.Duration : 1, !0, e.Mask)) : new RefCompDefine_1.TransitStruct(0, 0, 0, 0, !1);
            const s = new RefCompDefine_1.PlayRateStruct(Math.abs(r.Rate ?? 1), 0, r.RateEase?.Duration);
            switch (r.RateEase?.Type)
            {
                case IAction_1.EEaseType.Transient:
                    s.EaseType = 0;
                    s.EaseDuration = 0;
                    break;
                case IAction_1.EEaseType.InOutCubic:
                    s.EaseType = 3;
                    s.EaseExponent = 3;
                    break;
                case IAction_1.EEaseType.OutQuart:
                    s.EaseType = 2;
                    s.EaseExponent = 4;
                    break;
                case IAction_1.EEaseType.OutSine:
                    s.EaseType = 5;
                    break;
                default:
                    IAction_1.EEaseType.Linear;
                    s.EaseType = 0
            }
            this.G2_(r.LevelSequencePath, UE.LevelSequence; e =>
            {
                if (e?.IsValid())
                {
                    switch (LevelSequencePreprocessHelper_1.LevelSequencePreprocessHelper.Apply(e, r.PreprocessOperation); this.SimpleSequenceActor ? this.SimpleSequenceActor.GetSequenceActor()?.GetSequence() !== e && this.SimpleSequenceActor.SetSequenceData(e) : this.SimpleSequenceActor = new SimpleLevelSequenceActor_1.default(e); this.KTM.Start(this.SimpleSequenceActor, e, r); this.SimpleSequenceActor.UpdateSettings(r.KeepUI); this.SimpleSequenceActor.SetCanPlayInLoading(!0 === r.IsPlayOnTeleport), r.IsEnableCenterOffset && this.SimpleSequenceActor.SetOriginTransform(), r.Mark && 0 < r.Mark.length ? (this.aRl?.OnSequencePlayToMark(r.Mark; this.SimpleSequenceActor.GetCurrentFrame(), o, r.LevelSequencePath); this.SimpleSequenceActor.AddOnPauseCallback(this.aRl?.OnSequencePaused)) : r.LoopRange?.LeftMark && this.SimpleSequenceActor.PlayToMark(r.LoopRange.LeftMark, t, i, s, o), RefCompLevelSequenceController.MJ.Start(), RefCompDefine_1.PrePhysicsSequenceConfig.Check(r.LevelSequencePath) && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 0"), r.PlayMode)
                    {
                        case "shortestPath":
                            this.SimpleSequenceActor.PlayToMarkByCheckWay(r.Mark, t, i, s, o);
                            break;
                        case "instant":
                            this.SimpleSequenceActor.PlayToMark(r.Mark, t, i, s, !0);
                            break;
                        case "loop":
                            r.LoopRange ? this.SimpleSequenceActor.PlayLoopBetweenMarks(r.LoopRange, (r.Rate ?? 1) < 0, t, i, s, o) : this.SimpleSequenceActor.PlayLoop((r.Rate ?? 1) < 0, -1, t, i, s);
                            break;
                        default:
                            this.SimpleSequenceActor.PlayToMark(r.Mark, t, i, s, o)
                    }
                    RefCompDefine_1.PrePhysicsSequenceConfig.Check(r.LevelSequencePath) && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "Animation.ForbiddenEvaluateTwice 1"), RefCompLevelSequenceController.MJ.Stop()
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "此LevelEvent只能配置在SceneActorRefComponent中")
            })
        }
    }
    pSS(e)
    {
        var t;
        i = e.LevelSequencePath;
        return !(!i || "None" === i || (t = !0 === e.IsCarryCharacter ? 1 : 0, void 0 !== this.cSS && this.cSS !== t ? (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[RefCompLevelSequenceController] Sequence 驱动方式冲突,同一组件不可混用驱动方式,跳过本次播放", ["Path", i], ["LockedMode";
this.cSS], ["DesiredMode", t]), 1) : 1 == (this.cSS = t) && (this.vSS(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[RefCompLevelSequenceController] 分流至逐帧驱动分支(ManualTick)", ["Path", i]); this.ySS(e), 1)))
    }
    vSS(e)
    {
        var t = [];
        e.Intro && t.push("Intro"), e.Outro && t.push("Outro"), !0 === e.KeepUI && t.push("KeepUI"), !0 === e.IsPlayOnTeleport && t.push("IsPlayOnTeleport"), e.RateEase && t.push("RateEase"), 0 !== t.length && Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[RefCompLevelSequenceController] ManualTick(IsCarryCharacter)分支暂不支持以下配置,将被忽略,请勿与角色承载混用或改用引擎驱动", ["Path", e.LevelSequencePath], ["UnsupportedFields", t.join(",")])
    }
    ySS(r)
    {
        const o = r.LevelSequencePath;
        s = this.NextSequenceJumpToEnd;
        e = (this.hSS || (this.hSS = new ManualTickSequenceDriver_1.ManualTickSequenceDriver); this.lSS += 1; this.lSS);
        this.G2_(o, UE.LevelSequence; t =>
        {
            if (e === this.lSS)
                if (t?.IsValid())
                {
                    if (this.hSS)
                    {
                        let e;
                        var i;
                        r.Mark && 0 < r.Mark.length && (i = this.hSS.GetSequenceActor()?.SequencePlayer?.GetCurrentTime().Time.FrameNumber.Value ?? 0; this.aRl?.OnSequencePlayToMark(r.Mark, i, s, o); this.aRl) && (e = this.aRl.OnSequencePaused);
                        this.hSS.Play(t, r, s, () =>
                        {
                            e?.(), TimerSystem_1.TimerSystem.Next(() =>
                            {
                                !0 !== this.hSS?.IsPlaying() && this.gSS()
                            })
                        });
                        this.hSS.IsPlaying() ? (this.fSS(), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[RefCompLevelSequenceController] 逐帧驱动 Sequence 开始播放", ["Path", o])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[RefCompLevelSequenceController] 逐帧驱动 Sequence 瞬时归位, 无需注册 PreMoveTick", ["Path", o])
                    }
                }
            else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "[RefCompLevelSequenceController] 逐帧驱动 Sequence 加载失败", ["Path", o])
        })
    }
    G2_(e, t, i; r = 100)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 40, "[SceneItemReference] 通过保序回调的方式异步加载资源：开始加载", ["PbDataId";
this.PbDataId], ["Path", e]);
        this.O2_ || (this.O2_ = new Queue_1.Queue);
        const o = new ResourceLoadCallbackHandle(e, i);
        return this.O2_.Push(o);
        o.ResourceSystemId = ResourceSystem_1.ResourceSystem.LoadAsync(e, t; e =>
        {
            this.F2_(o, e)
        }, r), o.ResourceSystemId
    }
    F2_(e, t)
    {
        for (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 40, "[SceneItemReference] 通过保序回调的方式异步加载资源：加载完成", ["PbDataId";
this.PbDataId], ["Path", e.Path]); e.Asset = t; e.LoadAsyncFinished = !0; this.O2_ && !this.O2_.Empty && this.O2_.Front?.LoadAsyncFinished;)
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 40, "[SceneItemReference] 通过保序回调的方式异步加载资源：执行回调", ["PbDataId";
this.PbDataId], ["Path", e.Path]);
            const i = this.O2_.Pop();
            RefCompDefine_1.PrePhysicsSequenceConfig.Check(i?.Path) ? ControllerHolder_1.ControllerHolder.PlotController.NextAfterTick(() =>
            {
                i?.Callback?.(i.Asset, i.Path)
            }) : i?.Callback?.(i.Asset, i.Path)
        }
    }
    ForceSwitchSceneCamera(e)
    {
        return this.SimpleSequenceActor ? this.SimpleSequenceActor.ForceSwitchSceneCamera(e) : (e && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 46, "时间控制装置启动请求:失败，SimpleSequenceActor为空"), !1)
    }
    OnChangeTimeDilation(e)
    {
        this.SimpleSequenceActor?.SetTimeDilation(e);
        this.hSS?.SetTimeDilation(e)
    }
    IsPlaying()
    {
        return 1 === this.cSS ? this.hSS?.IsPlaying() ?? !1 : this.SimpleSequenceActor?.IsPlaying() ?? !1
    }
    GetPlayingSequenceActor()
    {
        return this.hSS?.GetSequenceActor() ?? this.SimpleSequenceActor?.GetSequenceActor()
    }
    IsPlayToMarkFinished(e)
    {
        var t;
        return 1 === this.cSS ? !(!this.hSS || this.hSS.IsPlaying()) && void 0 !== (t = this.hSS.GetMarkTimeInSeconds(e)) && Math.abs(this.hSS.GetCurrentSeconds() - t) <= SequenceDriveHelper_1.SEQUENCE_TIME_EPSILON : !!this.SimpleSequenceActor && void 0 !== (t = this.SimpleSequenceActor.GetMarkValue(e)) && !this.IsPlaying() && this.SimpleSequenceActor.GetCurrentFrame() === t
    }
    IsPlayBetweenMarks(e, t)
    {
        var i, r, o;
        return 1 === this.cSS ? !!this.hSS && (o = this.hSS.GetMarkTimeInSeconds(e); r = this.hSS.GetMarkTimeInSeconds(t), void 0 !== o) && void 0 !== r && (i = Math.min(o, r); o = Math.max(o, r), i <= (r = this.hSS.GetCurrentSeconds())) && r <= o : !!this.SimpleSequenceActor && (i = this.SimpleSequenceActor.GetMarkValue(e); r = this.SimpleSequenceActor.GetMarkValue(t), void 0 !== i) && void 0 !== r && (o = Math.min(i, r); e = Math.max(i, r), o <= (t = this.SimpleSequenceActor.GetCurrentFrame())) && t <= e
    }
    CreateSequenceProgressController(e)
    {
        var t;
        if (!StringUtils_1.StringUtils.IsBlank(e) && "None" !== e) return t = new SplineConstrainedDragSequenceProgressController;
        this.G2_(e, UE.LevelSequence, t.OnSequenceLoaded), t;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 73, "[SplineConstrainedDragSequenceProgressController] Sequence 路径无效", ["Path", e])
    }
}(exports.RefCompLevelSequenceController = RefCompLevelSequenceController).MJ = Stats_1.Stat.Create("RefCompLevelSequenceController");
//# sourceMappingURL=RefCompLevelSequenceController.js.map
