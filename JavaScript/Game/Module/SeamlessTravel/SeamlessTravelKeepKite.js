"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SeamlessTravelKeepKite = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    InputDefine_1 = require("../../NewWorld/Character/Common/Component/Input/InputLayerFunction/InputDefine"),
    DEFAULT_KITE_SKELETAL_MESH_PATH =
    "/Game/Aki/Character/NPC/AlienNPC/Level_C/SC1Fengzheng/Model/SC1Fengzheng.SC1Fengzheng",
    DEFAULT_KITE_ANIM_PATH =
    "/Game/Aki/Character/NPC/AlienNPC/Level_C/SC1Fengzheng/CommonAnim/SC1Fengzheng_State03_Montage.SC1Fengzheng_State03_Montage",
    KITE_HOOK_BEAM_EFFECT_PATH = "/Game/Aki/Effect/Niagara/NI_Common/NS_Fx_Hook_Beam1.NS_Fx_Hook_Beam1",
    KITE_HOOK_BALL_EFFECT_PATH = "/Game/Aki/Effect/Niagara/NI_Common/NS_Fx_Hook_Maodian.NS_Fx_Hook_Maodian",
    KITE_HOOK_BEAM_OWNER_SOCKET = "Bip001LHand",
    KITE_HOOK_BEAM_NIAGARA_ENDPOS_VAR = "end",
    KITE_ACTOR_REF_NAME = "Fengzheng";
class SeamlessTravelKeepKite {
    constructor() {
        this.Hte = void 0, this.nx = void 0, this.cl1 = !1, this.mQo = !1, this.h41 = void 0, this.l41 = void 0,
            this._41 = 0, this.u41 = void 0, this.c41 = void 0, this.d41 = void 0, this.f41 = void 0, this.g41 =
            void 0, this.C41 = void 0, this.AWu = void 0, this.V$o = Transform_1.Transform.Create(), this.Tdc =
            Vector_1.Vector.Create(), this.p41 = "", this.v41 = "", this.y41 = "", this.tNu = Transform_1.Transform
            .Create(), this.M41 = Transform_1.Transform.Create(), this.E41 = Vector_1.Vector.Create(), this.PWu =
            void 0, this.xWu = void 0, this.I41 = void 0
    }
    get IsInit() {
        return this.cl1
    }
    get IsActive() {
        return this.mQo
    }
    Init(t, i) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39, "[无缝传送KeepKite] 初始化KeepKite(开始)"), this.Hte =
            Global_1.Global.BaseCharacter?.CharacterActorComponent, this.Hte ? this.IsInit ? i?.(!0) : (this.nx = t,
                this.nx ? (this.p41 = KITE_HOOK_BEAM_EFFECT_PATH, this.v41 = KITE_HOOK_BALL_EFFECT_PATH, this.y41 =
                    KITE_HOOK_BEAM_OWNER_SOCKET, this.I41 = i, this.h41?.IsValid() || ResourceSystem_1
                    .ResourceSystem.LoadAsync(DEFAULT_KITE_SKELETAL_MESH_PATH, UE.SkeletalMesh, t => {
                        t?.IsValid() ? (this.h41 = t, this.T41()) : this.b41()
                    }, 100, "SeamlessTravel"), this.l41?.IsValid() || ResourceSystem_1.ResourceSystem.LoadAsync(
                        DEFAULT_KITE_ANIM_PATH, UE.AnimationAsset, t => {
                            t?.IsValid() ? (this.l41 = t, this.T41()) : this.b41()
                        }, 100, "SeamlessTravel"), this.c41?.IsValid() || ResourceSystem_1.ResourceSystem.LoadAsync(
                        this.p41, UE.NiagaraSystem, t => {
                            t?.IsValid() ? (this.c41 = t, this.T41()) : this.b41()
                        }, 100, "SeamlessTravel"), this.d41?.IsValid() || ResourceSystem_1.ResourceSystem.LoadAsync(
                        this.v41, UE.NiagaraSystem, t => {
                            t?.IsValid() ? (this.d41 = t, this.T41()) : this.b41()
                        }, 100, "SeamlessTravel"), this.T41()) : i?.(!1)) : (Log_1.Log.CheckError() && Log_1.Log
                .Error("Teleport", 39, "[无缝传送KeepKite] 初始化失败，无效的ActorComp", ["ActorName", Global_1.Global
                    .BaseCharacter?.GetName()
                ]), i?.(!1))
    }
    b41() {
        var t = this.I41;
        this.I41 = void 0, t?.(!1)
    }
    R41() {
        var t = this.I41;
        this.I41 = void 0, t?.(!0)
    }
    T41() {
        this.IsInit || this.h41?.IsValid() && this.l41?.IsValid() && this.c41?.IsValid() && this.d41?.IsValid() &&
            this.L41()
    }
    L41() {
        var t;
        this.Hte?.Actor?.IsValid() && (this.u41 = ActorSystem_1.ActorSystem.Get(UE.SkeletalMeshActor.StaticClass(),
                    MathUtils_1.MathUtils.DefaultTransformDouble), this.f41 = ActorSystem_1.ActorSystem.Get(UE.Actor
                    .StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble), this.g41 = ActorSystem_1
                .ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble), this.u41
                ?.IsValid()) && this.f41?.IsValid() && this.g41?.IsValid() && (GlobalData_1.GlobalData
                .IsPlayInEditor && (this.u41.SetActorLabel("SeamlessTravel_KiteActor"), this.f41.SetActorLabel(
                    "SeamlessTravel_BeamActor"), this.g41.SetActorLabel("SeamlessTravel_BallActor")), (t = this.u41
                    .GetSkeletalMeshComponent())
                ?.IsValid()) ? (t.SetSkeletalMesh(this.h41), t.PlayAnimation(this.l41, !0), this._41 && t
                .SetPosition(this._41), t.VisibilityBasedAnimTickOption = 0, this.u41.SetActorHiddenInGame(!0), this
                .C41 = this.f41.AddComponentByClass(UE.NiagaraComponent.StaticClass(), !1, MathUtils_1.MathUtils
                    .DefaultTransform, !1), this.C41.SetAsset(this.c41), TimerSystem_1.TimerSystem.Next(() => {
                    UE.KuroEffectLibrary.SetNiagaraSimulationMinDeltaTime(this.C41, -1)
                }), this.f41.K2_AttachToComponent(this.Hte.Actor.Mesh, FNameUtil_1.FNameUtil.GetDynamicFName(this
                    .y41), 2, 2, 2, !1), this.f41.SetActorHiddenInGame(!0), this.AWu = this.g41.AddComponentByClass(
                    UE.NiagaraComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1), this.AWu
                .SetAsset(this.d41), TimerSystem_1.TimerSystem.Next(() => {
                    UE.KuroEffectLibrary.SetNiagaraSimulationMinDeltaTime(this.AWu, -1), UE.KuroEffectLibrary
                        .SetNiagaraFrameDeltaTime(this.AWu, 1)
                }), this.g41.SetActorHiddenInGame(!0), this.UpdateKeepKite(), this.cl1 = !0, Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Teleport", 39, "[无缝传送KeepKite] 初始化KeepKite(完成)"), this.R41()) : this
            .b41()
    }
    Tick(t) {
        this.IsInit && this.IsActive && this.UpdateKeepKite()
    }
    UpdateKeepKite() {
        var t, i;
        this.u41?.IsValid() && (this.Hte?.Actor.IsValid() && this.u41.D_K2_SetActorTransform(this.w41(this.M41)
                .ToUeTransform(), !1, void 0, !0), t = this.A41(this.E41), this.C41?.IsValid() && (i = UE
                .KismetMathLibrary.WD_WorldToLocal(GlobalData_1.GlobalData.World, t.ToUeVector()), this.C41
                .SetNiagaraVariableVec3(KITE_HOOK_BEAM_NIAGARA_ENDPOS_VAR, i)), this.g41?.IsValid()) && this.g41
            .D_K2_SetActorLocation(t.ToUeVector(), !1, void 0, !0)
    }
    Destroy() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39, "[无缝传送KeepKite] 清理KeepKite"), this.cl1 = !1, this
            .c41 = void 0, this.C41 = void 0, ActorSystem_1.ActorSystem.Put("SeamlessTravelKeepKite.Destroy", this
                .f41), this.f41 = void 0, this.d41 = void 0, this.AWu = void 0, ActorSystem_1.ActorSystem.Put(
                "SeamlessTravelKeepKite.Destroy", this.g41), this.g41 = void 0, this.h41 = void 0, this.l41 =
            void 0, this._41 = 0, ActorSystem_1.ActorSystem.Put("SeamlessTravelKeepKite.Destroy", this.u41), this
            .u41 = void 0, this.Hte = void 0, this.nx = void 0
    }
    AppearEffect(t) {
        var i, s, e;
        this.IsInit ? this.IsActive ? t?.(!0) : this.u41?.IsValid() && this.Hte?.Actor.IsValid() ? (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Teleport", 39, "[无缝传送KeepKite] 显示效果"), this.mQo = !0, (i = this.Hte
                .Entity.GetComponent(110))
            ?.GetIsHooking() && "KiteHook" === i.GetCurrentTarget()
            ?.GetHookInteractType() && (i.GetCurrentTargetEntity()
                .Entity?.Disable("[无缝传送KeepKite] 隐藏风筝声骸"), i.SetIsHookEndByInterrupt(!0), (this.Hte.Entity
                    ?.GetComponent(45))
                ?.EndSkill(InputDefine_1.SKILL_ID_XA_KITE, "[无缝传送KeepKite] 停止勾风筝技能")), this.u41
            .SetActorHiddenInGame(!1), this.f41?.SetActorHiddenInGame(!1), this.g41?.SetActorHiddenInGame(!1),
            i = this.Hte.SkeletalMesh, s = this.Hte.Entity.GetComponent(88)
            ?.Hulu, e = this.u41.SkeletalMeshComponent, i?.IsValid() && (this.PWu = i.bCastHiddenShadow, i
                .bCastHiddenShadow = !0), s?.IsValid() && (this.xWu = s.bCastHiddenShadow, s
                .bCastHiddenShadow = !0), e?.IsValid() && (e.bCastHiddenShadow = !0), this.C41?.IsValid() && (
                this.C41.bCastHiddenShadow = !0), this.AWu?.IsValid() && (this.AWu.bCastHiddenShadow = !0), t?.(
                !0)) : t?.(!1) : t?.(!1)
    }
    DisappearEffect(t) {
        var i, s, e;
        this.IsInit ? (this.IsActive && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39,
                "[无缝传送KeepKite] 隐藏效果"), this.mQo = !1, this.u41?.SetActorHiddenInGame(!0), this.f41
            ?.SetActorHiddenInGame(!0), this.g41?.SetActorHiddenInGame(!0), i = this.Hte?.SkeletalMesh, s =
            this.Hte?.Entity.GetComponent(88)
            ?.Hulu, e = this.u41?.SkeletalMeshComponent, i?.IsValid() && void 0 !== this.PWu && (i
                .bCastHiddenShadow = this.PWu), s?.IsValid() && void 0 !== this.xWu && (s
                .bCastHiddenShadow = this.xWu), e?.IsValid() && (e.bCastHiddenShadow = !1), this.C41
            ?.IsValid() && (this.C41.bCastHiddenShadow = !1), this.AWu?.IsValid()) && (this.AWu
            .bCastHiddenShadow = !1), t?.(!0)) : t?.(!1)
    }
    SetInitData(t, i) {
        var t = t.GetComponent(218),
            s = t.GetActorInSceneInteraction(KITE_ACTOR_REF_NAME),
            t = t.Owner?.D_GetTransform() ?? t.ActorTransform,
            e = s?.D_GetTransform() ?? t,
            i = i.GetComponent(1),
            h = i.ActorTransform;
        this.V$o.FromUeTransform(e.GetRelativeTransform(h)), this.Tdc.DeepCopy(i.ActorGravityDirectProxy), this.tNu
            .FromUeTransform(t.GetRelativeTransform(e)), s instanceof UE.SkeletalMeshActor && (h = s
                .GetSkeletalMeshComponent(), this.h41 = h?.SkeletalMesh, i = h?.GetAnimInstance(), this.l41 = i
                ?.GetCurrentActiveMontage(), this._41 = i?.Montage_GetPosition(void 0) ?? 0)
    }
    A41(t) {
        var i;
        return this.u41?.IsValid() && (i = this.tNu.ToUeTransform()
            .op_Multiply(this.u41.D_GetTransform()), t.DeepCopy(i.GetLocation())), t
    }
    w41(t) {
        return this.Hte?.Actor.IsValid() && t.FromUeTransform(this.V$o.ToUeTransform()
            .op_Multiply(this.Hte.Actor.D_GetTransform())), t
    }
    GetSeamlessTravelActors(t) {
        return this.u41 && t.push(this.u41), this.f41 && t.push(this.f41), this.g41 && t.push(this.g41), t
    }
}
exports.SeamlessTravelKeepKite = SeamlessTravelKeepKite;
//# sourceMappingURL=SeamlessTravelKeepKite.js.map
