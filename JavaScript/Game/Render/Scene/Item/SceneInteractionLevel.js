"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneInteractionLevel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    ObjectUtils_1 = require("../../../../Core/Utils/ObjectUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder");
class SceneInteractionLevel {
    constructor() {
        this.LevelStreamingDynamic = void 0, this.LevelName = "", this.Location = void 0, this.Rotation = void 0,
            this.PbDataId = 0, this.HandleId = 0, this.CurrentState = void 0, this.LoadingLevelComplete = !1, this
            .InteractionActor = void 0, this.HasTempState = !1, this.TempTargetState = void 0, this
            .TempNeedTransition = !1, this.IsDestroyed = !1, this.Active = !0, this.TempForce = !1, this
            .OnLevelStreamingShowCallback = void 0, this.OnLevelStreamingLoadedCallback = void 0, this
            .OnLevelStreamingHideCallback = void 0, this.t_r = !1
    }
    Init(t, e, i, s, h, o, n, r, a = !1, c = 0, l) {
        this.LevelStreamingDynamic = t, this.LevelName = e, this.Location = i, this.Rotation = s, this.HandleId = h,
            this.CurrentState = o, this.HasTempState = !1, this.t_r = a, this.PbDataId = c, this
            .LevelStreamingDynamic.bInitiallyLoaded = !0, this.LevelStreamingDynamic.bInitiallyVisible = !0, this
            .LevelStreamingDynamic.SetShouldBeLoaded(!0), this.LevelStreamingDynamic.SetShouldBeVisible(r), this
            .LoadingLevelComplete = !1, this.IsDestroyed = !1, this.OnLevelStreamingShowCallback = n, this
            .OnLevelStreamingLoadedCallback = l, SceneInteractionLevel.Xt1 && Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Interaction", 72, "[SceneInteractionLevel.Init]", ["HandleId", h], ["LevelName", e], [
                "IsInitShow", a
            ], ["afterLoadVisible", r]), this.LevelStreamingDynamic.OnLevelShown.Add(() => {
                this.i_r("Init")
            }), this.LevelStreamingDynamic.OnLevelLoaded.Add(() => {
                this.aKf("Init")
            })
    }
    ToggleLevelVisible(t, e, i = void 0, s = "") {
        if (this.LevelStreamingDynamic?.IsValid()) {
            var h = this.GetAllActorsInLevel();
            if (h && !t && e)
                for (let t = 0, e = h.Num(); t < e; t++) {
                    var o = h.Get(t);
                    o instanceof UE.Actor && o.SetActorHiddenInGame(!0)
                }
            this.LevelStreamingDynamic.SetShouldBeVisible(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Interaction", 72, "[SceneInteractionLevel.ToggleLevelVisible]", ["HandleId", this.HandleId], [
                    "LevelName", this.LevelName
                ], ["Visible", t], ["NeedHidden", e], ["Reason", s]), t ? (this.OnLevelStreamingShowCallback =
                i, this.LevelStreamingDynamic.OnLevelShown.Clear(), this.LevelStreamingDynamic.OnLevelShown.Add(
                    () => {
                        this.i_r(s)
                    })) : (this.InteractionActor?.TryStopCurrentState(), this.InteractionActor?.Clear(), this
                .OnLevelStreamingHideCallback = i, this.LevelStreamingDynamic.OnLevelHidden.Clear(), this
                .LevelStreamingDynamic.OnLevelHidden.Add(() => {
                    this.q4a(s)
                }))
        }
    }
    get MainActor() {
        return this.InteractionActor
    }
    GetAllActorsInLevel() {
        var t;
        if (this.LevelStreamingDynamic) return (t = this.LevelStreamingDynamic.GetLoadedLevel()) ? UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetLevelActors(t) : void 0;
        Log_1.Log.CheckError() && Log_1.Log.Error("RenderScene", 11, "错误，流送关卡为空!!!!!!!!!!!!!")
    }
    IsStreamingComplete() {
        return this.LoadingLevelComplete
    }
    IsInfoDestroyed() {
        return this.IsDestroyed
    }
    Destroy() {
        this.IsDestroyed = !0, this.SetCollisionActorsOwner(void 0), this.InteractionActor && this.InteractionActor
            .Clear(), this.LevelStreamingDynamic && (this.LevelStreamingDynamic.OnLevelShown.Clear(), this
                .LevelStreamingDynamic.OnLevelLoaded.Clear(), this.LevelStreamingDynamic.SetShouldBeLoaded(!1)),
            this.LevelStreamingDynamic = void 0, this.InteractionActor = void 0, this.OnLevelStreamingShowCallback =
            void 0, this.OnLevelStreamingHideCallback = void 0
    }
    Update(t) {
        !this.Active || this.IsDestroyed || this.LoadingLevelComplete && this.InteractionActor?.IsValid() && this
            .InteractionActor.Update(t)
    }
    SwitchToState(t, e, i, s) {
        if (this.Active) {
            if (this.InteractionActor) return this.o_r(t, e, i, s);
            this.HasTempState = !0, this.TempTargetState = t, this.TempNeedTransition = e, this.TempForce = i
        } else this.CurrentState = t;
        return !0
    }
    GetAllActor() {
        if (this.LoadingLevelComplete && this.InteractionActor?.IsValid()) return this.InteractionActor
        .GetAllActor()
    }
    GetActorByKey(t) {
        var e;
        if (this.LoadingLevelComplete && this.InteractionActor?.IsValid()) return e = void 0, (e = this
            .InteractionActor.GetActorByKey(t)) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderScene",
            11, "获取actor失败 level:" + this.LevelName + " 不存在key=" + t + " 的Actor"), e
    }
    GetActorOriginalRelTransform(t) {
        if (this.LoadingLevelComplete && this.InteractionActor?.IsValid()) return this.InteractionActor
            .GetActorOriginalRelTransform(t)
    }
    GetRefActorsByTag(t) {
        if (this.LoadingLevelComplete && this.InteractionActor?.IsValid()) return this.InteractionActor
            .GetRefActorsByTag(t)
    }
    o_r(t, e, i, s) {
        return !!this.InteractionActor?.IsValid() && (i || this.CurrentState !== t ? (this.CurrentState = t, this
            .InteractionActor.SetState(t, e, s), !0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "RenderScene", 13, "切换状态失败，无法切换到当前状态", ["LevelName", this.LevelName]), !1))
    }
    GetCurrentState() {
        return this.InteractionActor ? this.InteractionActor.GetCurrentState() : 21
    }
    ChangePlayDirection(t) {
        this.InteractionActor && this.InteractionActor.ChangeDirection(t)
    }
    PlaySceneEffect(t) {
        this.InteractionActor && this.InteractionActor.PlayIndependentEffect(t)
    }
    EndSceneEffect(t) {
        this.InteractionActor && this.InteractionActor.EndIndependentEffect(t)
    }
    PlaySceneEndEffect(t) {
        this.InteractionActor && this.InteractionActor.PlayIndependentEndEffect(t)
    }
    Dkd(t) {
        var i = ConfigManager_1.ConfigManager.RenderModuleConfig.LevelCustomPrimitiveData?.get(this.PbDataId);
        if (i && 0 < i.CustomPrimitiveDataIndex0.length) {
            var s = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetLevelActors(t);
            for (let e = 0, t = s.Num(); e < t; ++e) {
                var h = s.Get(e);
                if (h.IsValid()) {
                    var o = h.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
                    for (let t = 0; t < o.Num(); t++) {
                        var n = o.Get(e);
                        if (n.IsValid()) switch (i.CustomPrimitiveDataIndex0.length) {
                            case CommonDefine_1.ONE:
                                n.SetCustomPrimitiveDataFloat(CommonDefine_1.ZERO, i.CustomPrimitiveDataIndex0[
                                    CommonDefine_1.ZERO]);
                                break;
                            case CommonDefine_1.TWO:
                                n.SetCustomPrimitiveDataVector2(CommonDefine_1.ZERO, new UE.Vector2D(i
                                    .CustomPrimitiveDataIndex0[CommonDefine_1.ZERO], i
                                    .CustomPrimitiveDataIndex0[CommonDefine_1.ONE]));
                                break;
                            case CommonDefine_1.THREE:
                                n.SetCustomPrimitiveDataVector3(CommonDefine_1.ZERO, new UE.Vector(i
                                    .CustomPrimitiveDataIndex0[CommonDefine_1.ZERO], i
                                    .CustomPrimitiveDataIndex0[CommonDefine_1.ONE], i
                                    .CustomPrimitiveDataIndex0[CommonDefine_1.TWO]));
                                break;
                            case CommonDefine_1.FOUR:
                                n.SetCustomPrimitiveDataVector4(CommonDefine_1.ZERO, new UE.Vector4(i
                                    .CustomPrimitiveDataIndex0[CommonDefine_1.ZERO], i
                                    .CustomPrimitiveDataIndex0[CommonDefine_1.ONE], i
                                    .CustomPrimitiveDataIndex0[CommonDefine_1.TWO], i
                                    .CustomPrimitiveDataIndex0[CommonDefine_1.THREE]));
                                break;
                            default:
                                Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 72,
                                    "[SceneInteractionLevel.OnLevelShow] CustomPrimitiveData太长", [
                                        "CustomPrimitiveData0", i.CustomPrimitiveDataIndex0
                                    ])
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 72,
                            "[SceneInteractionLevel.OnLevelShow] Comp无效", ["LevelName", this.LevelName])
                    }
                }
            }
        }
    }
    aKf(t) {
        SceneInteractionLevel.Xt1 && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 18,
                "[SceneInteractionLevel.OnLevelLoaded]", ["HandleId", this.HandleId], ["Reason", t], [
                    "LastWorldOrigin", this.LevelStreamingDynamic?.LoadedLevel?.LastWorldOrigin
                ], ["LevelName", this.LevelName]), this.OnLevelStreamingLoadedCallback?.(), this
            .OnLevelStreamingLoadedCallback = void 0
    }
    i_r(t) {
        var e, i;
        this.LevelStreamingDynamic ? (this.LoadingLevelComplete = !0, e = this.LevelStreamingDynamic
            .GetLoadedLevel(), i = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSceneInteractionLevelActor(e),
            this.InteractionActor = i, this.InteractionActor?.IsValid() ? (this.InteractionActor.Init(this
                .PbDataId, this.HandleId, this.LevelName, () => {
                    this.o_r(this.CurrentState, !1, !0, !this.t_r), this.OnLevelStreamingShowCallback &&
                        this.OnLevelStreamingShowCallback(), this.OnLevelStreamingShowCallback = void 0,
                        this.HasTempState && (this.o_r(this.TempTargetState, this.TempNeedTransition, this
                            .TempForce, !this.t_r), this.HasTempState = !1), this.LevelStreamingDynamic
                        ?.OnLevelShown.Clear()
                }), this.Dkd(e), SceneInteractionLevel.Xt1 && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Interaction", 72, "[SceneInteractionLevel.OnLevelShow]", ["HandleId", this.HandleId], [
                    "Reason", t
                ], ["LastWorldOrigin", this.LevelStreamingDynamic?.LoadedLevel?.LastWorldOrigin], [
                    "LevelName", this.LevelName
                ])) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderScene", 11,
                    "找不到关卡蓝图,查看prefab是否按照规范进行制作", ["LevelName", this.LevelName]), this.LevelStreamingDynamic
                .OnLevelShown.Clear())) : Log_1.Log.CheckError() && Log_1.Log.Error("RenderScene", 11,
            "错误，流送关卡为空!!!!!!!!!!!!!", ["this.LevelName", this.LevelName])
    }
    q4a(t) {
        this.OnLevelStreamingHideCallback && this.OnLevelStreamingHideCallback(), this
            .OnLevelStreamingHideCallback = void 0, this.LevelStreamingDynamic?.OnLevelHidden.Clear(),
            SceneInteractionLevel.Xt1 && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 72,
                "[SceneInteractionLevel.OnLevelHide]", ["HandleId", this.HandleId], ["Reason", t], [
                    "LastWorldOrigin", this.LevelStreamingDynamic?.LoadedLevel?.LastWorldOrigin
                ], ["LevelName", this.LevelName])
    }
    GetAttachActor() {
        if (this.InteractionActor?.IsValid()) return this.InteractionActor.GetAttachParentActor()
    }
    AttachToActor(t) {
        this.InteractionActor?.IsValid() && this.InteractionActor.RootComponent?.IsValid() && (0 === this
            .InteractionActor.RootComponent.Mobility && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderScene",
                    39, "Prefab根场景组件的移动性为Static, 将被强行设置为Movable, 后续请检查Prefab并修改", ["LevelName", this.LevelName]
                    ), this.InteractionActor.RootComponent.SetMobility(2)), t = ControllerHolder_1
            .ControllerHolder.AttachToActorController.AttachToActor(this.InteractionActor, t, 2,
                "AttachToActor", void 0, 1, 1, 1, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderScene",
                39, "测试AttachToActor", ["ret", t]), this.InteractionActor.D_K2_SetActorRelativeLocation(Vector_1
                .Vector.ZeroVectorDouble, !1, void 0, !1), this.InteractionActor.K2_SetActorRelativeRotation(
                Rotator_1.Rotator.ZeroRotator, !1, void 0, !1))
    }
    SetCollisionActorsOwner(e) {
        if (this.InteractionActor?.IsValid()) {
            if (this.InteractionActor.CollisionActors) {
                var i = this.InteractionActor.CollisionActors.Num();
                for (let t = 0; t < i; t++) {
                    var s = this.InteractionActor.CollisionActors.Get(t);
                    ObjectUtils_1.ObjectUtils.IsValid(s) && s.SetOwner(e)
                }
            }
            if (this.InteractionActor.PartCollisionActorsAndCorrespondingTags) {
                var h = this.InteractionActor.PartCollisionActorsAndCorrespondingTags.Num();
                for (let t = 0; t < h; t++) {
                    var o = this.InteractionActor.PartCollisionActorsAndCorrespondingTags.GetKey(t);
                    ObjectUtils_1.ObjectUtils.IsValid(o) && o.SetOwner(e)
                }
            }
        }
    }
    GetMainCollisionActor() {
        return this.InteractionActor?.IsValid() && this.InteractionActor.CollisionActors && 0 < this
            .InteractionActor.CollisionActors?.Num() ? this.InteractionActor.CollisionActors.Get(0) : void 0
    }
    GetSkeletalMeshActor() {
        return this.InteractionActor?.IsValid() && this.InteractionActor.AllSkeletalMeshActors && 0 < this
            .InteractionActor.AllSkeletalMeshActors?.Num() ? this.InteractionActor.AllSkeletalMeshActors.Get(0) :
            void 0
    }
    GetPartCollisionActorTag(t) {
        if (this.InteractionActor?.IsValid()) return this.InteractionActor.PartCollisionActorsAndCorrespondingTags
            ?.Get(t)
    }
    GetPartCollisionActorsNum() {
        if (this.InteractionActor?.IsValid()) return this.InteractionActor.PartCollisionActorsAndCorrespondingTags
            ?.Num()
    }
    GetPartCollisionActor(t) {
        if (this.InteractionActor?.IsValid() && this.InteractionActor.PartCollisionActorsAndCorrespondingTags) {
            var e = this.InteractionActor.PartCollisionActorsAndCorrespondingTags.Num();
            if (!(e <= t)) return this.InteractionActor.PartCollisionActorsAndCorrespondingTags?.GetKey(t)
        }
    }
    GetInteractionEffectHookActors() {
        if (this.InteractionActor.InteractionEffectHookActors) return this.InteractionActor
            .InteractionEffectHookActors
    }
    PlayExtraEffect(t, e) {
        this.InteractionActor?.IsValid() && this.InteractionActor.PlayExtraEffectOnTagsChange(t, e)
    }
    PlayKuroSkeletalMeshDestruction(t, e) {
        this.InteractionActor?.IsValid() && this.InteractionActor.PlayKuroSkeletalMeshDestruction(t, e)
    }
    StopExtraEffect(t) {
        this.InteractionActor?.IsValid() && this.InteractionActor.StopExtraEffectOnTagsChange(t)
    }
    UpdateHitInfo(t, e) {
        this.InteractionActor?.IsValid() && this.InteractionActor.UpdateHitInfo(t.ToUeVector(), e)
    }
    UpdateRangeOverlapInfo(t, e) {
        this.InteractionActor?.IsValid() && this.InteractionActor.UpdateRangeOverlapInfo(t, e)
    }
    GetActiveTagSequencePlaybackProgress(t) {
        if (this.InteractionActor?.IsValid()) return this.InteractionActor.GetActiveTagSequencePlaybackProgress(t)
    }
    SetActiveTagSequencePlaybackProgress(t, e) {
        this.InteractionActor?.IsValid() && this.InteractionActor.SetActiveTagSequencePlaybackProgress(t, e)
    }
    GetActiveTagSequenceDurationTime(t) {
        if (this.InteractionActor?.IsValid()) return this.InteractionActor.GetActiveTagSequenceDurationTime(t)
    }
    SetActiveTagSequenceDurationTime(t, e) {
        this.InteractionActor?.IsValid() && this.InteractionActor.SetActiveTagSequenceDurationTime(t, e)
    }
    PauseActiveTagSequence(t) {
        this.InteractionActor?.IsValid() && this.InteractionActor.PauseActiveTagSequence(t)
    }
    ResumeActiveTagSequence(t, e = !1) {
        this.InteractionActor?.IsValid() && this.InteractionActor.ResumeActiveTagSequence(t, e)
    }
    GetIsActiveTagSequencePlayReverseFromConfig(t) {
        if (this.InteractionActor?.IsValid()) return this.InteractionActor
            .GetIsActiveTagSequencePlayReverseFromConfig(t)
    }
    PlayActiveTagSequenceTo(t, e, i = !1) {
        this.InteractionActor?.IsValid() && this.InteractionActor.PlayActiveTagSequenceTo(t, e, i)
    }
    SetOverrideSeqBindActor(t, e) {
        this.InteractionActor?.IsValid() && this.InteractionActor.SetOverrideSeqBindActor(t, e)
    }
    UnsetOverrideSeqBindActor(t, e) {
        this.InteractionActor?.IsValid() && this.InteractionActor.UnsetOverrideSeqBindActor(t, e)
    }
    GetReceivingDecalsActors() {
        if (this.InteractionActor?.IsValid()) return this.InteractionActor.ReceivingDecalsActors
    }
    Disable() {
        this.Active = !1, this.InteractionActor && (this.InteractionActor.Active = !1)
    }
    Enable() {
        this.Active = !0, this.InteractionActor && (this.InteractionActor.Active = !0)
    }
}(exports.SceneInteractionLevel = SceneInteractionLevel)
.Xt1 = !1;
//# sourceMappingURL=SceneInteractionLevel.js.map
