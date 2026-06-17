"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ProjectorPuzzleController = void 0;
const UE = require("ue"),
    cpp_1 = require("cpp"),
    Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathCommon_1 = require("../../../Core/Utils/Math/MathCommon"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    BACKGROUND_DECAL_ATTACH_ACTOR_KEY = "ProjectorDecalAttachActor",
    BACKGROUND_DECAL_DELAY_REMOVE_ASSISTANT_ACTOR = 5e3,
    SPOT_LIGHT_KEY = "SpotLight",
    SHADOW_COMPENSATION_SCALE = 3.3,
    SHADOW_COMPENSATION_MATERIAL_PATH =
    "/Game/Aki/Render/Shaders/Scene/Interaction/MaterialInstance/MI_SceneInteraction_PlaneShadow.MI_SceneInteraction_PlaneShadow",
    SHADOW_COMPENSATION_LIGHT_POINT_POS_NAME = new UE.FName("LightPointPos"),
    ROTATION_LOOP_AUDIO_EVENT = "play_sfx_gp_projectorpuzzle_stonerotate_loop",
    ROTATION_RTPC_NAME = "projectorpuzzle_rotation",
    DRAG_RTPC_MAX_ANGULAR_VELOCITY = 2 * Math.PI;
class ProjectorPuzzleController {
    static StartProjectorPuzzle(t, e) {
        this.sQC(), this.aQC("[ProjectorPuzzleController] StartProjectorPuzzleClearPending"), this.hQC();
        var o, r, a, i = this.FUC(t, e);
        i && (this.CloseGameplay(!1, !1), (o = i.ProjectorConfig) ? (r = i.TargetRotators, (a = ModelManager_1
                .ModelManager.ProjectorModel)
            .Reset(), a.InitFromComponent(t, o.RotationSpeed, o.DragRotationCoefficient ?? 0, o
                .MatchTolerance, r, e), this.NUC(i)) : e(!1))
    }
    static async NUC(t) {
        var e = await t.WaitForMeshReady(),
            o = ModelManager_1.ModelManager.ProjectorModel;
        o?.IsActive && (e ? (e = t.AttachActor, o && e?.IsValid() ? (o.AttachActor = e, this.lQC(e, o
                .InitialAttachRelativeRotator), this._ip(t, o) && this.m0C(t.BackgroundEntityId, t
                .BackgroundDecalPath) ? ModelManager_1.ModelManager.ProjectorModel?.IsActive &&
            UiManager_1.UiManager.OpenView("ProjectorPuzzleView") : this.CloseGameplay(!0, !0, !1)) : (
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100,
                "ProjectorPuzzle启动失败，挂点Actor无效"), this.CloseGameplay(!0, !0, !1))) : this.CloseGameplay(!0,
            !0, !1))
    }
    static FUC(t, o) {
        var e, r, a, i = (t, ...e) => {
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100, t, ...e), o(!1)
            },
            t = EntitySystem_1.EntitySystem.Get(t);
        return t ? (t = t.GetComponent(364)) ? (e = t.ProjectorConfig) ? t.Pattern ? !(r = t.TargetRotators) || r
            .length <= 0 ? i("ProjectorPuzzle启动失败，RotationTargetAngles为空") : t.MeshPath ? (r = t.BackgroundEntityId,
                a = t.BackgroundDecalPath, r && a ? t : i("ProjectorPuzzle启动失败，背景板配置缺失", ["BackgroundEntityId", r],
                    ["BackgroundDecalPath", a])) : i("ProjectorPuzzle启动失败，被投影物mesh为空") : i(
                "ProjectorPuzzle启动失败，找不到投影仪玩法配置", ["ProjectorPatternId", e.ProjectorPatternId]) : i(
                "ProjectorPuzzle启动失败，缺少ProjectorComponent配置") : i("ProjectorPuzzle启动失败，缺少ProjectorComponent组件") : i(
                "ProjectorPuzzle启动失败，实体不存在")
    }
    static CloseGameplay(t = !1, e = !0, o = !1) {
        var r, a, i, _ = ModelManager_1.ModelManager.ProjectorModel;
        _ && _.IsActive && (t = t ? _.FinishCallback : void 0, r = _.BackgroundDecalEffectId, a = this._QC, i = this
            .uQC, this.sQC(), this.aQC("[ProjectorPuzzleController] ClearPendingBeforeCloseGameplay"), this
            .hQC(), EffectSystem_1.EffectSystem.IsValid(r) ? (EffectSystem_1.EffectSystem.StopEffectById(r,
                    "[ProjectorPuzzleController] DelayStopBackgroundDecal", !1), a?.IsValid() ? (this.dQC = a,
                    this.mQC = i, this.gQC(), this.fQC = TimerSystem_1.TimerSystem.Delay(() => {
                            this.fQC = void 0, this.aQC(
                                "[ProjectorPuzzleController] DelayRemoveAssistantActor"), this.hQC()
                        }, BACKGROUND_DECAL_DELAY_REMOVE_ASSISTANT_ACTOR, void 0,
                        "[ProjectorPuzzleController] DelayRemoveAssistantActor")) : Log_1.Log.CheckWarn() &&
                Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorPuzzle准备延迟移除辅助Actor时对象已失效", [
                    "BackgroundEntityId", i
                ])) : a?.IsValid() && cpp_1.FKuroGameBudgetAllocatorInterface.RemoveAssistantActor(a), this
            ._QC = void 0, this.uQC = 0, this.uip(), this.cip(_), _.Reset(), e && UiManager_1.UiManager
            .CloseView("ProjectorPuzzleView"), t?.(o))
    }
    static ResetGameplay() {
        var t = ModelManager_1.ModelManager.ProjectorModel,
            e = t?.AttachActor;
        t && t.IsActive && e?.IsValid() && (t.IsCompleted = !1, this.uip(), t.ResetInputState(), this.cQC(e, t
            .InitialAttachRelativeRotator))
    }
    static BeginInput(t, e, o, r) {
        var a = ModelManager_1.ModelManager.ProjectorModel;
        a?.IsActive && !a.IsCompleted && (a.DragCenterX = t, a.DragCenterY = e, this.f0C(t, e, o, r, a.DragCenterX,
            a.DragCenterY, a.LastArcballVector), a.HasLastArcballVector = !0)
    }
    static UpdateInput(t, e, o, r) {
        var a = ModelManager_1.ModelManager.ProjectorModel;
        a?.IsActive && !a.IsCompleted && (a.HasLastArcballVector ? (this.f0C(t, e, o, r, a.DragCenterX, a
                .DragCenterY, a.TempArcballVector), this.VUC(t, e, o, r, a.DragCenterX, a.DragCenterY) ? (a
                .DragCenterX = t, a.DragCenterY = e, this.f0C(t, e, o, r, a.DragCenterX, a.DragCenterY, a
                    .TempArcballVector)) : this.g0C(a.LastArcballVector, a.TempArcballVector), a
            .LastArcballVector.DeepCopy(a.TempArcballVector)) : this.BeginInput(t, e, o, r))
    }
    static EndInput() {
        var t = ModelManager_1.ModelManager.ProjectorModel;
        t?.IsActive && (t.HasLastArcballVector = !1)
    }
    static Update(t, e = 0) {
        var o = ModelManager_1.ModelManager.ProjectorModel;
        o?.IsActive && !o.IsCompleted && (Math.abs(e) > MathUtils_1.MathUtils.SmallNumber && this.yMC(e, t), this
            .C0C(), this.dip(), this.mip(t))
    }
    static UpdateStickRotation(t, e, o) {
        var r, a = ModelManager_1.ModelManager.ProjectorModel,
            i = a?.AttachActor;
        !a || a.IsCompleted || !i?.IsValid() || Math.abs(t) <= MathUtils_1.MathUtils.SmallNumber && Math.abs(e) <=
            MathUtils_1.MathUtils.SmallNumber || (o = o * MathUtils_1.MathUtils.MillisecondToSecond) <= 0 || (r = a
                .RotationSpeed) <= 0 || (t = -t * r * MathCommon_1.MathCommon.DegToRad * o, e = e * r * MathCommon_1
                .MathCommon.DegToRad * o, Math.abs(t) <= MathUtils_1.MathUtils.SmallNumber && Math.abs(e) <=
                MathUtils_1.MathUtils.SmallNumber) || (this.HUC(a.TempRotator) ? (a.TempRotator.Quaternion(a
                        .TempQuat2), a.TempAxis.Set(0, 0, 1), a.TempQuat2.RotateVector(a.TempAxis, a.TempWorldAxis),
                    a.TempAxis.Set(1, 0, 0), a.TempQuat2.RotateVector(a.TempAxis, a.TempArcballVector)) : (a
                    .TempWorldAxis.Set(0, 0, 1), a.TempArcballVector.Set(1, 0, 0)), Math.abs(t) > MathUtils_1
                .MathUtils.SmallNumber && !a.TempWorldAxis.IsNearlyZero(MathUtils_1.MathUtils.SmallNumber) && (a
                    .TempWorldAxis.Normalize(), Quat_1.Quat.ConstructorByAxisAngle(a.TempWorldAxis, t, a.TempQuat),
                    a.TempQuat2.FromUeQuat(i.K2_GetActorQuaternion()), a.TempQuat.Multiply(a.TempQuat2, a
                    .TempQuat2), a.TempQuat2.Rotator(a.TempRotator), i.K2_SetActorRotation(a.TempRotator
                        .ToUeRotator(), !1), a.FrameStickAngle += Math.abs(t)), Math.abs(e) > MathUtils_1.MathUtils
                .SmallNumber && !a.TempArcballVector.IsNearlyZero(MathUtils_1.MathUtils.SmallNumber) && (a
                    .TempArcballVector.Normalize(), Quat_1.Quat.ConstructorByAxisAngle(a.TempArcballVector, e, a
                        .TempQuat), a.TempQuat2.FromUeQuat(i.K2_GetActorQuaternion()), a.TempQuat.Multiply(a
                        .TempQuat2, a.TempQuat2), a.TempQuat2.Rotator(a.TempRotator), i.K2_SetActorRotation(a
                        .TempRotator.ToUeRotator(), !1), a.FrameStickAngle += Math.abs(e)))
    }
    static m0C(t, e) {
        var o, r, a, i = ModelManager_1.ModelManager.ProjectorModel;
        return !(!i?.IsActive || ((r = (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t))
                ?.Entity) && r.IsInit ? (o = (r = r.GetComponent(218))
                ?.Owner)
            ?.IsValid() ? (r = r?.GetActorInSceneInteraction(BACKGROUND_DECAL_ATTACH_ACTOR_KEY))
            ?.IsValid() ? ((a = new UE.TransformDouble)
                .SetLocation(r.D_K2_GetActorLocation()), a.SetRotation(r.K2_GetActorQuaternion()), a =
                EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, a, e,
                    "[ProjectorPuzzleController] SpawnBackgroundDecal"), EffectSystem_1.EffectSystem
                .IsValid(a) ? (EffectSystem_1.EffectSystem.GetEffectActor(a)
                    ?.K2_AttachToActor(r, void 0, 2, 2, 2, !1), i.BackgroundDecalEffectId = a, i
                    .BackgroundActor = o, this.uQC = t, this._QC = r, cpp_1
                    .FKuroGameBudgetAllocatorInterface.AddAssistantActor(r), 0) : (Log_1.Log.CheckWarn() &&
                    Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorPuzzle背景贴花加载失败", ["decalPath", e], [
                        "BackgroundEntityId", t
                    ], ["EffectcID", a]), 1)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle",
                100, "ProjectorPuzzle背景贴花挂点Actor无效", ["BackgroundEntityId", t], ["AttachActorKey",
                    BACKGROUND_DECAL_ATTACH_ACTOR_KEY
                ]), 1) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100,
                "ProjectorPuzzle背景板Actor无效", ["BackgroundEntityId", t]), 1) : (Log_1.Log.CheckWarn() &&
                Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorPuzzle背景板实体无效", ["BackgroundEntityId", t]),
                1)))
    }
    static gQC() {
        var t, e;
        this.CQC || (t = this.mQC) <= 0 || ((e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t))
            ?.Valid ? (this.pQC = e, EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName
                .RemoveEntity, this.vQC), this.CQC = !0) : Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                "ProjectorPuzzle", 100, "ProjectorPuzzle注册背景板移除监听失败，实体句柄无效", ["BackgroundEntityId", t]))
    }
    static hQC() {
        var t;
        this.CQC && ((t = this.pQC) && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName
            .RemoveEntity, this.vQC) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1
            .EEventName.RemoveEntity, this.vQC), this.pQC = void 0, this.CQC = !1)
    }
    static sQC() {
        this.fQC?.Valid() && TimerSystem_1.TimerSystem.Remove(this.fQC), this.fQC = void 0
    }
    static aQC(t) {
        var e = this.dQC;
        e?.IsValid() ? cpp_1.FKuroGameBudgetAllocatorInterface.RemoveAssistantActor(e) : 0 < this.mQC && Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100, "ProjectorPuzzle移除辅助Actor时对象已失效", [
                "BackgroundEntityId", this.mQC
            ], ["Reason", t]), this.dQC = void 0, this.mQC = 0
    }
    static C0C() {
        var t = ModelManager_1.ModelManager.ProjectorModel,
            e = t?.AttachActor;
        if (t && !t.IsCompleted && e?.IsValid() && 0 !== t.TargetRotators.length) {
            t.TempRotator.FromUeRotator(e.K2_GetActorRotation());
            var o = t.MatchTolerance;
            for (const r of t.TargetRotators)
                if (t.TempRotator.Equals(r, o)) return void this.p0C()
        }
    }
    static p0C() {
        var t = ModelManager_1.ModelManager.ProjectorModel;
        t && !t.IsCompleted && (t.IsCompleted = !0, this.v0C())
    }
    static v0C() {
        ModelManager_1.ModelManager.ProjectorModel?.IsActive && this.CloseGameplay(!0, !0, !0)
    }
    static g0C(e, o) {
        var r = ModelManager_1.ModelManager.ProjectorModel,
            a = r?.AttachActor;
        if (r && !r.IsCompleted && a?.IsValid() && (o.CrossProduct(e, r.TempAxis), !r.TempAxis.IsNearlyZero(
                MathUtils_1.MathUtils.SmallNumber))) {
            var e = MathUtils_1.MathUtils.Clamp(e.DotProduct(o), -1, 1);
            let t = Math.acos(e);
            t <= MathUtils_1.MathUtils.SmallNumber || (0 < (o = r.DragRotationCoefficient) && (t *= o), e = r
                .TempAxis.X, r.TempAxis.X = r.TempAxis.Y, r.TempAxis.Y = e, r.TempAxis.Normalize(), this.HUC(r
                    .TempRotator) ? (r.TempRotator.Quaternion(r.TempQuat2), r.TempQuat2.RotateVector(r.TempAxis,
                    r.TempWorldAxis)) : r.TempWorldAxis.DeepCopy(r.TempAxis), Quat_1.Quat
                .ConstructorByAxisAngle(r.TempWorldAxis, t, r.TempQuat), r.TempQuat2.FromUeQuat(a
                    .K2_GetActorQuaternion()), r.TempQuat.Multiply(r.TempQuat2, r.TempQuat2), r.TempQuat2
                .Rotator(r.TempRotator), a.K2_SetActorRotation(r.TempRotator.ToUeRotator(), !1), r
                .FrameDragAngle += Math.abs(t))
        }
    }
    static yMC(t, e) {
        var o, r = ModelManager_1.ModelManager.ProjectorModel,
            a = r?.AttachActor;
        !r || r.IsCompleted || !a?.IsValid() || (e = e * MathUtils_1.MathUtils.MillisecondToSecond) <= 0 || (o = r
            .RotationSpeed) <= 0 || (t = t * o * MathCommon_1.MathCommon.DegToRad * e, Math.abs(t) <=
            MathUtils_1.MathUtils.SmallNumber) || (r.TempAxis.Set(0, 1, 0), this.HUC(r.TempRotator) ? (r
                .TempRotator.Quaternion(r.TempQuat2), r.TempQuat2.RotateVector(r.TempAxis, r.TempWorldAxis)) : r
            .TempWorldAxis.Set(0, 1, 0), r.TempWorldAxis.IsNearlyZero(MathUtils_1.MathUtils.SmallNumber)) || (r
            .TempWorldAxis.Normalize(), Quat_1.Quat.ConstructorByAxisAngle(r.TempWorldAxis, t, r.TempQuat), r
            .TempQuat2.FromUeQuat(a.K2_GetActorQuaternion()), r.TempQuat.Multiply(r.TempQuat2, r.TempQuat2), r
            .TempQuat2.Rotator(r.TempRotator), a.K2_SetActorRotation(r.TempRotator.ToUeRotator(), !1), r
            .FrameStickAngle += Math.abs(t))
    }
    static f0C(r, a, i, _, s, l, n) {
        i *= .5, _ *= .5;
        if (i <= 0 || _ <= 0) n.Reset();
        else {
            let t = MathUtils_1.MathUtils.Clamp((r - s) / i, -1, 1),
                e = MathUtils_1.MathUtils.Clamp((a - l) / _, -1, 1);
            r = t * t + e * e;
            let o = 0;
            r <= 1 ? o = Math.sqrt(1 - r) : r > MathUtils_1.MathUtils.SmallNumber && (s = Math.sqrt(r), t /= s, e /=
                s, o = 0), n.Set(o, t, e)
        }
    }
    static VUC(t, e, o, r, a, i) {
        o *= .5, r *= .5;
        return !(o <= 0 || r <= 0) && 1 <= (t = (t - a) / o) * t + (a = (e - i) / r) * a
    }
    static HUC(t) {
        var e = ModelManager_1.ModelManager.ProjectorModel;
        return !!e && !!e.BackgroundActor?.IsValid() && (t.FromUeRotator(e.BackgroundActor.K2_GetActorRotation()), !
            0)
    }
    static lQC(t, e) {
        t = t.K2_GetRootComponent();
        t?.IsValid() ? e.FromUeRotator(t.RelativeRotation) : (e.Set(0, 0, 0), Log_1.Log.CheckWarn() && Log_1.Log
            .Warn("ProjectorPuzzle", 100, "ProjectorPuzzle缓存挂点初始相对旋转失败，RootComponent无效"))
    }
    static cQC(t, e) {
        t.K2_SetActorRelativeRotation(e.ToUeRotator(), !1, void 0, !1)
    }
    static mip(t) {
        var e, o, r, a, i = ModelManager_1.ModelManager.ProjectorModel;
        i?.IsActive && (e = i.AttachActor)
            ?.IsValid() && (o = i.FrameDragAngle, r = i.FrameStickAngle, i.FrameDragAngle = 0, i.FrameStickAngle =
                0, t = t * MathUtils_1.MathUtils.MillisecondToSecond, (a = o + r > MathUtils_1.MathUtils
                    .SmallNumber && 0 < t) && i.RotationAudioHandle <= 0 ? i.RotationAudioHandle = AudioSystem_1
                .AudioSystem.PostEvent(ROTATION_LOOP_AUDIO_EVENT, e) : !a && 0 < i.RotationAudioHandle && (
                    AudioSystem_1.AudioSystem.ExecuteAction(i.RotationAudioHandle, 0), i.RotationAudioHandle = 0),
                0 < t) && (i = (a = i.RotationSpeed * MathCommon_1.MathCommon.DegToRad) > MathUtils_1.MathUtils
                .SmallNumber ? MathUtils_1.MathUtils.Clamp(r / t / a, 0, 1) : 0, r =
                DRAG_RTPC_MAX_ANGULAR_VELOCITY > MathUtils_1.MathUtils.SmallNumber ? MathUtils_1.MathUtils.Clamp(o /
                    t / DRAG_RTPC_MAX_ANGULAR_VELOCITY, 0, 1) : 0, a = Math.max(i, r), AudioSystem_1.AudioSystem
                .SetRtpcValue(ROTATION_RTPC_NAME, a, {
                    Actor: e
                }))
    }
    static uip() {
        var t = ModelManager_1.ModelManager.ProjectorModel;
        t && (0 < t.RotationAudioHandle && (AudioSystem_1.AudioSystem.ExecuteAction(t.RotationAudioHandle, 0), t
                .RotationAudioHandle = 0), t.FrameDragAngle = 0, t.FrameStickAngle = 0, (t = t.AttachActor)
            ?.IsValid()) && AudioSystem_1.AudioSystem.SetRtpcValue(ROTATION_RTPC_NAME, 0, {
            Actor: t
        })
    }
    static _ip(a, t) {
        var e = a.ProjectedActor;
        if (!e?.IsValid()) return !1;
        e = e.StaticMeshComponent?.StaticMesh;
        if (!e?.IsValid()) return !1;
        const i = ActorSystem_1.ActorSystem.Get(UE.StaticMeshActor.StaticClass(), MathUtils_1.MathUtils
            .DefaultTransformDouble);
        if (!i?.IsValid()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100,
            "ProjectorPuzzle阴影补偿Actor创建失败"), !1;
        const _ = i.StaticMeshComponent;
        return _ ? (_.SetMobility(2), _.SetStaticMesh(e), _.SetCastShadow(!1), _.MobileCastShadow = !1,
            SHADOW_COMPENSATION_MATERIAL_PATH && ResourceSystem_1.ResourceSystem.LoadAsync(
                SHADOW_COMPENSATION_MATERIAL_PATH, UE.MaterialInterface, t => {
                    var e = ModelManager_1.ModelManager.ProjectorModel;
                    if (e?.IsActive)
                        if (i.IsValid() && _.IsValid())
                            if (t?.IsValid())
                                if (a.Valid) {
                                    var o = a.Entity.GetComponent(218);
                                    if (o) {
                                        o = o.GetActorInSceneInteraction(SPOT_LIGHT_KEY);
                                        if (o?.IsValid()) {
                                            var r = UE.KismetMaterialLibrary.CreateDynamicMaterialInstance(i,
                                            t);
                                            if (r?.IsValid()) {
                                                for (let t = 0; t < _.GetNumMaterials(); t++) _.SetMaterial(t,
                                                    r);
                                                t = Vector_1.Vector.Create(o.D_K2_GetActorLocation()), o =
                                                    new UE.LinearColor(t.X, t.Y, t.Z, 0), t = (r
                                                        .SetVectorParameterValue(
                                                            SHADOW_COMPENSATION_LIGHT_POINT_POS_NAME, o), a
                                                        .ProjectedActor);
                                                t?.IsValid() && (i.D_K2_SetActorLocationAndRotation(t
                                                    .D_K2_GetActorLocation(), t.K2_GetActorRotation(), !
                                                    1, void 0, !1), i.D_SetActorScale3D(new UE
                                                    .VectorDouble(SHADOW_COMPENSATION_SCALE,
                                                        SHADOW_COMPENSATION_SCALE,
                                                        SHADOW_COMPENSATION_SCALE)))
                                            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle",
                                                100, "ProjectorPuzzle阴影补偿动态材质实例创建失败"), this.cip(e)
                                        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100,
                                                "ProjectorComponent找不到Light挂点Actor", ["Key", SPOT_LIGHT_KEY]),
                                            this.cip(e)
                                    } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100,
                                        "ProjectorComponent找不到SceneItemActorComponent组件"), this.cip(e)
                                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100,
                                    "ProjectorPuzzle阴影补偿材质回调时ProjectorComponent已失效"), this.cip(e);
                    else Log_1.Log.CheckWarn() && Log_1.Log.Warn("ProjectorPuzzle", 100,
                            "ProjectorPuzzle阴影补偿材质加载失败", ["MaterialPath", SHADOW_COMPENSATION_MATERIAL_PATH]),
                        this.cip(e);
                    else e.ShadowCompensationActor = void 0
                }), t.ShadowCompensationActor = i, !0) : (ActorSystem_1.ActorSystem.Put(
            "[ProjectorPuzzleController] ShadowActorNoMeshComp", i), !1)
    }
    static dip() {
        var t, e = ModelManager_1.ModelManager.ProjectorModel;
        e?.IsActive && (t = e.ShadowCompensationActor)
            ?.IsValid() && (e = e.AttachActor)
            ?.IsValid() && (e = e.K2_GetActorRotation(), t.K2_SetActorRotation(e, !1))
    }
    static cip(t) {
        var e = t.ShadowCompensationActor;
        e?.IsValid() && ActorSystem_1.ActorSystem.Put("[ProjectorPuzzleController] ReleaseShadowCompensationActor",
            e), t.ShadowCompensationActor = void 0
    }
}
exports.ProjectorPuzzleController = ProjectorPuzzleController, (_a = ProjectorPuzzleController)
    ._QC = void 0, ProjectorPuzzleController.uQC = 0, ProjectorPuzzleController.fQC = void 0, ProjectorPuzzleController
    .dQC = void 0, ProjectorPuzzleController.mQC = 0, ProjectorPuzzleController.pQC = void 0, ProjectorPuzzleController
    .CQC = !1, ProjectorPuzzleController.vQC = (t, e) => {
        _a.sQC(), _a.aQC("[ProjectorPuzzleController] BackgroundEntityRemoveAssistantActor"), _a.hQC()
    };
//# sourceMappingURL=ProjectorPuzzleController.js.map
