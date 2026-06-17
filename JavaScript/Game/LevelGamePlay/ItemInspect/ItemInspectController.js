"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemInspectController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathCommon_1 = require("../../../Core/Utils/Math/MathCommon"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    SceneInteractionManager_1 = require("../../Render/Scene/Interaction/SceneInteractionManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ItemInspectRangeChecker_1 = require("./ItemInspectRangeChecker"),
    ItemInspectPointManagerCreator_1 = require("./Point/ItemInspectPointManagerCreator"),
    PROFILE_KEY = "ItemInspectCheckVisible",
    ITEM_ROTATION_TOLERANCE = .1,
    FOCUS_ROTATION_TOLERANCE = .1;
class ItemInspectController extends ControllerBase_1.ControllerBase {
    static BindItemInspectActor(e) {
        e.IsValid() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "绑定物品检视Actor", ["Actor", e
            .GetName()
        ]), ModelManager_1.ModelManager.ItemInspectModel.OriginItemActor = e)
    }
    static TriggerRangeDebug() {
        ModelManager_1.ModelManager.ItemInspectModel.OpenRangeDebug = !ModelManager_1.ModelManager
            .ItemInspectModel.OpenRangeDebug
    }
    static OpenItemInspect(t, e, a) {
        var r = t.RangeCheckConfig,
            o = r.CenterOffset,
            n = Global_1.Global.CharacterCameraManager,
            M = Vector_1.Vector.Create(n.D_GetCameraLocation()),
            o = (M.X += o.X ?? 0, M.Y += o.Y ?? 0, M.Z += o.Z ?? 0, ItemInspectRangeChecker_1
                .ItemInspectRangeChecker.Create(r.Type, {
                    Height: r.Height,
                    Radius: r.Radius
                }, M, n.GetCameraRotation())),
            r = (0, ItemInspectPointManagerCreator_1.createPointManager)(t.InteractPointsConfig);
        o && r ? ModelManager_1.ModelManager.ItemInspectModel.OriginItemActor?.IsValid() ? ((M = UE.NewObject(UE
                .TraceLineElement.StaticClass()))
            .WorldContextObject = GlobalData_1.GlobalData.World, M.bIsSingle = !0, M.AddObjectTypeQuery(
                QueryTypeDefine_1.KuroObjectTypeQuery.WorldDynamic), n = t.TextUiConfig, ModelManager_1
            .ModelManager.ItemInspectModel.InitData(n.Type, t.RotateSpeed, o, r, t.ItemInteractFinishEffect,
                M, a), (o = ModelManager_1.ModelManager.ItemInspectModel.GetViewName()) ? (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "物品检视玩法开始"), ControllerHolder_1
                .ControllerHolder.SequenceController.PauseSequence("ItemInspect"), e?.(o), UiManager_1
                .UiManager.OpenViewByPlot(o, n, () => {
                    ModelManager_1.ModelManager.ItemInspectModel.OriginItemActor && ModelManager_1
                        .ModelManager.ItemInspectModel.OpenViewReady()
                }), this.u0d(() => {
                    var e, a, r = ModelManager_1.ModelManager.ItemInspectModel.OriginItemActor;
                    r?.IsValid() && (e = r.D_K2_GetActorLocation(), a = 0, a = SceneInteractionManager_1
                        .SceneInteractionManager.Get()
                        .CreateSceneInteractionLevel(t.PrefabPath, 0, e, r.K2_GetActorRotation(),
                        () => {
                                this.EId(!0), ModelManager_1.ModelManager.ItemInspectModel
                                    .LoadPrefabReady(), TimerSystem_1.TimerSystem.Next(() => {
                                        var e = ModelManager_1.ModelManager.ItemInspectModel
                                            .CurItemId,
                                            e = (this.sQu(e), SceneInteractionManager_1
                                                .SceneInteractionManager.Get()
                                                .GetSceneInteractionMainActor(e));
                                        e?.IsValid() && ModelManager_1.ModelManager
                                            .ItemInspectModel.TargetQuat.FromUeQuat(e
                                                .K2_GetActorQuaternion())
                                    })
                            }, !0, !1), ModelManager_1.ModelManager.ItemInspectModel.CurItemId =
                        a ?? 0, (r = Transform_1.Transform.Create())
                        .SetLocation(e), (a = ActorSystem_1.ActorSystem.Get(UE.StaticMeshActor
                            .StaticClass(), r.ToUeTransform()))
                        .SetActorHiddenInGame(!0), ModelManager_1.ModelManager.ItemInspectModel
                        .DarkStageActor = a, GlobalData_1.GlobalData.IsPlayInEditor && a
                        .SetActorLabel("ItemInspectDarkStage"), this.i0d()
                        .finally(() => {
                            var e = ModelManager_1.ModelManager.ItemInspectModel
                                .GetDarkStageAlpha(),
                                a = ModelManager_1.ModelManager.ItemInspectModel
                                .GetDarkStageBlendTime();
                            this.r0d(0, e, a)
                        }))
                })) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48, "物品检视界面类型未实现，开启失败"), a?.(!
                1), ModelManager_1.ModelManager.ItemInspectModel.ClearData())) : (Log_1.Log.CheckError() &&
            Log_1.Log.Error("LevelPlay", 48, "物品检视未绑定原物品，开启失败"), a?.(!1)) : (Log_1.Log.CheckError() && Log_1
            .Log.Error("LevelPlay", 48, "物品检视配置不合法，开启失败"), a?.(!1))
    }
    static FinishItemInspect(a) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "物品检视玩法结束");
        var e = ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageAlpha(),
            r = ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageBlendTime();
        this.r0d(e, 0, r, () => {
            var e = ModelManager_1.ModelManager.ItemInspectModel.CurItemId;
            SceneInteractionManager_1.SceneInteractionManager.Get()
                .ToggleSceneInteractionVisible(e, !1, !0, void 0, "FinishItemInspect"),
                SceneInteractionManager_1.SceneInteractionManager.Get()
                .DestroySceneInteraction(e), this.EId(!1), ModelManager_1.ModelManager.ItemInspectModel
                .GetFinishCallback()
                ?.(a), ModelManager_1.ModelManager.ItemInspectModel.ClearData(), ControllerHolder_1
                .ControllerHolder.SequenceController.ResumeSequence("ItemInspect")
        })
    }
    static InterruptItemInspect() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "物品检视玩法中断");
        var e = ModelManager_1.ModelManager.ItemInspectModel.GetViewName(),
            e = (e && UiManager_1.UiManager.IsViewOpen(e) && UiManager_1.UiManager.CloseView(e), ModelManager_1
                .ModelManager.ItemInspectModel.CurItemId);
        0 < e && (SceneInteractionManager_1.SceneInteractionManager.Get()
                .ToggleSceneInteractionVisible(e, !1, !0, void 0, "FinishItemInspect"),
                SceneInteractionManager_1.SceneInteractionManager.Get()
                .DestroySceneInteraction(e)), this.EId(!1), ModelManager_1.ModelManager.ItemInspectModel
            .GetFinishCallback()
            ?.(!0), ModelManager_1.ModelManager.ItemInspectModel.ClearData(), ControllerHolder_1
            .ControllerHolder.SequenceController.ResumeSequence("ItemInspect")
    }
    static EId(a) {
        var e = ModelManager_1.ModelManager.ItemInspectModel.OriginItemActor;
        if (e?.IsValid()) {
            e.SetActorHiddenInGame(a);
            var r = (0, puerts_1.$ref)(void 0),
                t = (e.GetAttachedActorDescendants(r, !0), (0, puerts_1.$unref)(r)),
                o = t.Num();
            for (let e = 0; e < o; e++) {
                var n = t.Get(e);
                n.IsValid() && n.SetActorHiddenInGame(a)
            }
        }
    }
    static u0d(a) {
        ModelManager_1.ModelManager.ItemInspectModel.IsInitGlobalConfig() ? a() : ResourceSystem_1
            .ResourceSystem.LoadTypeAsync("BP_ItemInspectGlobalConfig_C", () => {
                ResourceSystem_1.ResourceSystem.LoadAsync(
                    "/Game/Aki/Data/Level/ItemInspect/DA_ItemInspectGlobalConfig.DA_ItemInspectGlobalConfig",
                    UE.BP_ItemInspectGlobalConfig_C, e => {
                        e?.IsValid() && (ModelManager_1.ModelManager.ItemInspectModel.InitGlobalConfig(
                            e), a())
                    })
            })
    }
    static async i0d() {
        var e = ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageMeshPath();
        if ("" !== e) {
            const r = new CustomPromise_1.CustomPromise;
            if (ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.StaticMesh, e => {
                    var a;
                    e?.IsValid() && (a = ModelManager_1.ModelManager.ItemInspectModel.DarkStageActor)
                        ?.IsValid() ? (a.StaticMeshComponent.SetMobility(2), a.StaticMeshComponent
                            .SetStaticMesh(e), a.StaticMeshComponent.SetEnableGravity(!1), r.SetResult(!0)
                            ) : r.SetResult(!1)
                }), await r.Promise) {
                e = ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageMaterialPath();
                if ("" !== e) {
                    const t = new CustomPromise_1.CustomPromise;
                    ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.MaterialInstance, e => {
                        var a, r;
                        e?.IsValid() && (a = ModelManager_1.ModelManager.ItemInspectModel
                                .DarkStageActor)
                            ?.IsValid() && (e = a.StaticMeshComponent.CreateDynamicMaterialInstance(0,
                                e))
                            ?.IsValid() && (ModelManager_1.ModelManager.ItemInspectModel
                                .DarkStageMaterial = e, r = ModelManager_1.ModelManager.ItemInspectModel
                                .GetDarkStageScreenDepth(), e.SetScalarParameterValue(new UE.FName(
                                    "ScreenDepth"), r), e.SetScalarParameterValue(new UE.FName(
                                    "Base_Alpha_Multiply"), 0), a.SetActorHiddenInGame(!1)), t
                            .SetResult()
                    }), await t.Promise
                }
            }
        }
    }
    static r0d(o, n, M, _) {
        ModelManager_1.ModelManager.ItemInspectModel.DarkStageBlendTimer && (ModelManager_1.ModelManager
            .ItemInspectModel.DarkStageBlendTimer.Remove(), ModelManager_1.ModelManager.ItemInspectModel
            .DarkStageBlendTimer = void 0);
        const l = new UE.FName("Base_Alpha_Multiply");
        var e;
        if (M <= 0)(e = ModelManager_1.ModelManager.ItemInspectModel.DarkStageMaterial)
            ?.IsValid() && e.SetScalarParameterValue(l, n), _?.();
        else {
            let t = 0;
            ModelManager_1.ModelManager.ItemInspectModel.DarkStageBlendTimer = TimerSystem_1.TimerSystem
                .Forever(e => {
                    var a, r = ModelManager_1.ModelManager.ItemInspectModel.DarkStageMaterial;
                    (!r?.IsValid() || (e = (t += e) / M, a = MathUtils_1.MathUtils.Lerp(o, n, MathUtils_1
                        .MathUtils.Clamp(e, 0, 1)), r.SetScalarParameterValue(l, a), 1 <= e)) && (
                        ModelManager_1.ModelManager.ItemInspectModel.DarkStageBlendTimer?.Remove(),
                        ModelManager_1.ModelManager.ItemInspectModel.DarkStageBlendTimer = void 0, _?.())
                }, ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageBlendInterval())
        }
    }
    static InteractPoint(e, a) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "物品检视，执行交互效果开始"), this.hzu(), this
            .ResetRotateInput();
        const r = ModelManager_1.ModelManager.ItemInspectModel.GetPointManager();
        var t = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "物品检视，执行交互效果结束"), r.CheckPoint(e),
                a()
            },
            o = r.GetPoint(e),
            n = o?.EffectConfigs;
        !n || n.length <= 0 ? t() : ModelManager_1.ModelManager.ItemInspectModel.GetEffectCenter()
            .ExecuteEffects(n, o.IsChecked, o.ProtectTime, t)
    }
    static ReceiveRotateInput(e, a = !1) {
        ModelManager_1.ModelManager.ItemInspectModel.InputDirect.DeepCopy(e), ModelManager_1.ModelManager
            .ItemInspectModel.InputDirect.MultiplyEqual(a ? ModelManager_1.ModelManager.ItemInspectModel
                .GetGamePadSensitivity() : ModelManager_1.ModelManager.ItemInspectModel.GetDragSensitivity())
    }
    static ResetRotateInput() {
        ModelManager_1.ModelManager.ItemInspectModel.InputDirect.Reset()
    }
    static ResetItemRotation(e) {
        ModelManager_1.ModelManager.ItemInspectModel.ResettingItem = !0, ModelManager_1.ModelManager
            .ItemInspectModel.OnResetItemRotationFinish = e
    }
    static PlayFinishEffect(e) {
        var a = ModelManager_1.ModelManager.ItemInspectModel.GetFinishEffect();
        a ? ModelManager_1.ModelManager.ItemInspectModel.GetEffectCenter()
            .ExecuteEffects(a.EffectList, !1, a.ProtectTime ?? 0, e) : e?.()
    }
    static UpdateItemInspect(e) {
        var a;
        !ModelManager_1.ModelManager.ItemInspectModel.IsInspectReady() || (a = ModelManager_1.ModelManager
            .ItemInspectModel.CurItemId) <= 0 || (GlobalData_1.GlobalData.IsPlayInEditor && ModelManager_1
            .ModelManager.ItemInspectModel.OpenRangeDebug && this.RSd(), ModelManager_1.ModelManager
            .ItemInspectModel.FocusRotating ? (this.XEC(a, e), this.sQu(a)) : ModelManager_1.ModelManager
            .ItemInspectModel.ResettingItem ? (this.JWc(a, e), this.sQu(a)) : this.aQu(a, e) && this.sQu(a))
    }
    static RSd() {
        ModelManager_1.ModelManager.ItemInspectModel.GetRangeChecker()
            ?.DebugDraw()
    }
    static aQu(e, r) {
        e = SceneInteractionManager_1.SceneInteractionManager.Get()
            .GetSceneInteractionMainActor(e);
        if (!e?.IsValid()) return !1;
        var r = r * MathUtils_1.MathUtils.MillisecondToSecond,
            t = ModelManager_1.ModelManager.ItemInspectModel.GetInputSeedLimit(),
            a = ModelManager_1.ModelManager.ItemInspectModel.GetRotateInterpSpeed(),
            o = ModelManager_1.ModelManager.ItemInspectModel.InputDirect,
            n = ModelManager_1.ModelManager.ItemInspectModel.TargetQuat,
            M = ModelManager_1.ModelManager.ItemInspectModel.TempQuat;
        if (!o.IsNearlyZero()) {
            var _ = ModelManager_1.ModelManager.ItemInspectModel.TempVector,
                l = Global_1.Global.CharacterCameraManager;
            let e = r * o.X,
                a = r * o.Y;
            Math.abs(e) > t && (e = Math.sign(e) * t), Math.abs(a) > t && (a = Math.sign(a) * t), _
                .FromUeVector(l.D_GetActorUpVector()), Quat_1.Quat.ConstructorByAxisAngle(_, e * MathCommon_1
                    .MathCommon.DegToRad, M), M.Multiply(n, n), _.FromUeVector(l.D_GetActorRightVector()),
                Quat_1.Quat.ConstructorByAxisAngle(_, a * MathCommon_1.MathCommon.DegToRad, M), M.Multiply(n, n)
        }
        o = ModelManager_1.ModelManager.ItemInspectModel.TempRotator, o.FromUeRotator(e.K2_GetActorRotation()),
            t = ModelManager_1.ModelManager.ItemInspectModel.TempRotator2;
        return n.Rotator(t), !o.Equals(t, ITEM_ROTATION_TOLERANCE) && (M.FromUeQuat(e.K2_GetActorQuaternion()),
            Quat_1.Quat.Slerp(M, n, MathUtils_1.MathUtils.Clamp(a * r, 0, 1), M), M.Rotator(t), e
            .K2_SetActorRotation(t.ToUeRotator(), !1), !0)
    }
    static JWc(e, a) {
        var r, t, e = SceneInteractionManager_1.SceneInteractionManager.Get()
            .GetSceneInteractionMainActor(e),
            o = ModelManager_1.ModelManager.ItemInspectModel.OriginItemActor;
        e?.IsValid() && o?.IsValid() ? ((r = ModelManager_1.ModelManager.ItemInspectModel.TempRotator)
            .FromUeRotator(e.K2_GetActorRotation()), (t = ModelManager_1.ModelManager.ItemInspectModel
                .TempRotator2)
            .FromUeRotator(o.K2_GetActorRotation()), r.Equals(t, ITEM_ROTATION_TOLERANCE) ? (e
                .K2_SetActorRotation(t.ToUeRotator(), !1), ModelManager_1.ModelManager.ItemInspectModel
                .ResettingItem = !1, ModelManager_1.ModelManager.ItemInspectModel.OnResetItemRotationFinish
                ?.(), t.Quaternion(ModelManager_1.ModelManager.ItemInspectModel.TargetQuat)) : (MathUtils_1
                .MathUtils.RotatorInterpTo(r, t, a * MathUtils_1.MathUtils.MillisecondToSecond,
                    ModelManager_1.ModelManager.ItemInspectModel.GetResetItemRotationSpeed(), t), e
                .K2_SetActorRotation(t.ToUeRotator(), !1))) : (ModelManager_1.ModelManager.ItemInspectModel
            .ResettingItem = !1, ModelManager_1.ModelManager.ItemInspectModel.OnResetItemRotationFinish?.())
    }
    static ExecuteFocusRotation(e, a, r) {
        if (e) {
            const t = ModelManager_1.ModelManager.ItemInspectModel.TempRotator2;
            t.Set(e.Y ?? 0, e.Z ?? 0, e.X ?? 0), t.Quaternion(ModelManager_1.ModelManager.ItemInspectModel
                    .FocusTargetQuat), ModelManager_1.ModelManager.ItemInspectModel.FocusRotationElapsedTime =
                0, ModelManager_1.ModelManager.ItemInspectModel.FocusRotationSpeed = 5, ModelManager_1
                .ModelManager.ItemInspectModel.FocusRotationSpeedCurve = void 0, ModelManager_1.ModelManager
                .ItemInspectModel.OnFocusRotationFinish = r, a ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "LevelPlay", 7, "物品检视，加载聚焦旋转速度曲线", ["曲线路径", a]), ResourceSystem_1.ResourceSystem
                    .LoadAsync(a, UE.CurveFloat, e => {
                        e?.IsValid() ? (ModelManager_1.ModelManager.ItemInspectModel
                                .FocusRotationSpeedCurve = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                    "LevelPlay", 7, "物品检视，速度曲线加载成功，开始聚焦旋转", ["目标角度", t.ToString()])) : Log_1
                            .Log.CheckError() && Log_1.Log.Error("LevelPlay", 7, "物品检视，速度曲线加载失败，使用默认速度"),
                            ModelManager_1.ModelManager.ItemInspectModel.FocusRotating = !0
                    })) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 7, "物品检视，开始聚焦旋转（使用默认速度）", [
                    "目标角度", t.ToString()
                ]), ModelManager_1.ModelManager.ItemInspectModel.FocusRotating = !0)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 7, "物品检视，聚焦旋转配置无效"), r()
    }
    static XEC(a, r) {
        a = SceneInteractionManager_1.SceneInteractionManager.Get()
            .GetSceneInteractionMainActor(a);
        if (a?.IsValid()) {
            var t = ModelManager_1.ModelManager.ItemInspectModel.TempRotator,
                o = (t.FromUeRotator(a.K2_GetActorRotation()), ModelManager_1.ModelManager.ItemInspectModel
                    .TempRotator2);
            if (ModelManager_1.ModelManager.ItemInspectModel.FocusTargetQuat.Rotator(o), t.Equals(o,
                    FOCUS_ROTATION_TOLERANCE)) ModelManager_1.ModelManager.ItemInspectModel.FocusTargetQuat
                .Rotator(o), a.K2_SetActorRotation(o.ToUeRotator(), !1), ModelManager_1.ModelManager
                .ItemInspectModel.FocusRotating = !1, o.Quaternion(ModelManager_1.ModelManager.ItemInspectModel
                    .TargetQuat), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 7, "物品检视，聚焦旋转完成"),
                ModelManager_1.ModelManager.ItemInspectModel.FocusRotationElapsedTime = 0, ModelManager_1
                .ModelManager.ItemInspectModel.FocusRotationSpeedCurve = void 0, n = ModelManager_1.ModelManager
                .ItemInspectModel.OnFocusRotationFinish, ModelManager_1.ModelManager.ItemInspectModel
                .OnFocusRotationFinish = void 0, n?.();
            else {
                var n = r * MathUtils_1.MathUtils.MillisecondToSecond;
                ModelManager_1.ModelManager.ItemInspectModel.FocusRotationElapsedTime += n;
                let e = ModelManager_1.ModelManager.ItemInspectModel.FocusRotationSpeed;
                r = ModelManager_1.ModelManager.ItemInspectModel.FocusRotationSpeedCurve;
                r?.IsValid() && (e = r.GetFloatValue(ModelManager_1.ModelManager.ItemInspectModel
                    .FocusRotationElapsedTime)) < .1 && (e = .5), MathUtils_1.MathUtils.RotatorInterpTo(t,
                    o, n, e, o), a.K2_SetActorRotation(o.ToUeRotator(), !1)
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 7, "物品检视，聚焦旋转失败：主Actor无效"), ModelManager_1
            .ModelManager.ItemInspectModel.FocusRotating = !1, ModelManager_1.ModelManager.ItemInspectModel
            .OnFocusRotationFinish?.(), ModelManager_1.ModelManager.ItemInspectModel.OnFocusRotationFinish =
            void 0
    }
    static sQu(a) {
        var r = SceneInteractionManager_1.SceneInteractionManager.Get()
            .GetPartCollisionActorsNum(a) ?? 0;
        if (!(r <= 0)) {
            this.hzu();
            var t = ModelManager_1.ModelManager.ItemInspectModel.VisiblePoints,
                o = ModelManager_1.ModelManager.ItemInspectModel.VisiblePointsPool,
                n = ModelManager_1.ModelManager.ItemInspectModel.GetPointManager(),
                M = ModelManager_1.ModelManager.ItemInspectModel.GetRangeChecker(),
                _ = Global_1.Global.CharacterCameraManager.D_GetCameraLocation(),
                l = ModelManager_1.ModelManager.ItemInspectModel.GetLineElement();
            for (let e = 0; e < r; e++) {
                var i = SceneInteractionManager_1.SceneInteractionManager.Get()
                    .GetPartCollisionActor(a, e);
                if (i?.IsValid()) {
                    var g = SceneInteractionManager_1.SceneInteractionManager.Get()
                        .GetPartCollisionActorTag(a, i);
                    if (g) {
                        var g = g.TagId,
                            s = n.GetPoint(g);
                        if (s?.IsActive) {
                            i = i.D_K2_GetActorLocation();
                            if (M.IsPointInside(i)) {
                                if (!s.CancelTrace && l)
                                    if (TraceElementCommon_1.TraceElementCommon.SetStartLocation(l, i),
                                        TraceElementCommon_1.TraceElementCommon.SetEndLocation(l, _),
                                        TraceElementCommon_1.TraceElementCommon.LineTrace(l, PROFILE_KEY) && l
                                        .HitResult?.bBlockingHit) continue;
                                let e = o.pop();
                                e ? (e.TagId = g, e.Location.FromUeVector(i), e.IsChecked = s.IsChecked) : e = {
                                    TagId: g,
                                    Location: Vector_1.Vector.Create(i),
                                    IsChecked: s.IsChecked
                                }, t.push(e)
                            }
                        }
                    }
                }
            }
        }
    }
    static hzu() {
        var a = ModelManager_1.ModelManager.ItemInspectModel.VisiblePoints,
            r = ModelManager_1.ModelManager.ItemInspectModel.VisiblePointsPool,
            t = a.length;
        for (let e = 0; e < t; e++) {
            var o = a.pop();
            o && r.push(o)
        }
    }
}
exports.ItemInspectController = ItemInspectController;
//# sourceMappingURL=ItemInspectController.js.map
