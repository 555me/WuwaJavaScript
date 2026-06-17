"use strict";
var CharacterSwingComponent_1, __decorate = this && this.__decorate || function (t, i, e, r) {
    var s, h = arguments.length,
        a = h < 3 ? i : null === r ? r = Object.getOwnPropertyDescriptor(i, e) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, i, e, r);
    else
        for (var o = t.length - 1; 0 <= o; o--)(s = t[o]) && (a = (h < 3 ? s(a) : 3 < h ? s(i, e, a) : s(i, e)) ||
            a);
    return 3 < h && a && Object.defineProperty(i, e, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterSwingComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CharacterNameDefines_1 = require("../../CharacterNameDefines"),
    CustomMovementDefine_1 = require("../Move/CustomMovementDefine"),
    SWING_INTERVAL_TIME = 1e3;
class SwingConfig {
    constructor() {
        this.SitOnModelBufferTime = 400, this.StandUpModelBufferTime = 500, this.StandUpMoveAwayDist = 10, this
            .AttachSocket = "Bone_Root", this.AttachRotator = Rotator_1.Rotator.Create(), this.AttachLocation =
            Vector_1.Vector.Create(), this.ReferenceActor = "SkeletalMesh", this.AnimMontagePath = "", this
            .IsRole = !1
    }
    Init(t) {
        return this.IsRole = !1, t && (this.SitOnModelBufferTime = t.SitOnModelBufferTime, this
            .StandUpModelBufferTime = t.StandUpModelBufferTime, this.StandUpMoveAwayDist = t
            .StandUpMoveAwayDist, this.AttachSocket = t.AttachSocket, this.ReferenceActor = t.ReferenceActor,
            this.AttachRotator.Set(t.AttachRotator.Y, t.AttachRotator.Z, t.AttachRotator.X), this.AttachLocation
            .Set(t.AttachLocation.X, t.AttachLocation.Y, t.AttachLocation.Z), this.AnimMontagePath = t
            .SwingAnimation.ToAssetPathName(), this.AnimMontagePath.length), !1
    }
    InitRole(t, i) {
        return this.IsRole = !0, !!i && (this.SitOnModelBufferTime = i.SitOnModelBufferTime, this
            .StandUpModelBufferTime = i.StandUpModelBufferTime, this.StandUpMoveAwayDist = i
            .StandUpMoveAwayDist, this.AttachSocket = i.AttachSocket, this.ReferenceActor = i.ReferenceActor,
            this.AttachRotator.Set(i.AttachRotator.Y, i.AttachRotator.Z, i.AttachRotator.X), this.AttachLocation
            .Set(i.AttachLocation.X, i.AttachLocation.Y, i.AttachLocation.Z), !!(t = this.m0m(t, i
                .SwingAnimation))) && (this.AnimMontagePath = t, !0)
    }
    m0m(i, e) {
        if (e)
            for (let t = 0; t < e.Num(); t++)
                if (e.Get(t)
                    .RoleId.Contains(i)) return e.Get(t)
                    .SwingMontage.ToAssetPathName()
    }
}
let CharacterSwingComponent = CharacterSwingComponent_1 = class CharacterSwingComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.jrm = Vector_1.Vector.Create(), this.cz = Vector_1.Vector.Create(), this.cie =
                Rotator_1.Rotator.Create(), this.Mme = Transform_1.Transform.Create(), this.Man = void 0, this.Hte =
                void 0, this.Gce = void 0, this.oRe = void 0, this.Lie = void 0, this.Hrm = void 0, this.rRe =
                void 0, this.elm = void 0, this.tlm = void 0, this.IsSwinging = !1, this.IsStartSwing = !1, this
                .SwingState = 0, this.fbC = !1, this.LastEndSwingTime = 0
        }
        OnStart() {
            return this.Hte = this.Entity.GetComponent(3), this.Gce = this.Entity.GetComponent(50), this.oRe = this
                .Entity.GetComponent(191), this.Lie = this.Entity.GetComponent(221), !0
        }
        OnTick(t) {
            this.IsStartSwing && this.elm && this.Man?.Entity?.GetComponent(218)
                ?.GetIsSceneInteractionLoadCompleted() && (this.Hrm?.IsRole ? this.CbC() : this.pbC(), this
                    .IsStartSwing = !1), 2 === this.SwingState && this.Gce?.HasMoveInput && this.ExitLoopSwing()
        }
        StartSwing(t, i, e = !1) {
            this.IsSwinging ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42, "[CharacterSwing] 正在荡秋千", [
                "PbDataId", this.Hte?.CreatureData.GetPbDataId()
            ], ["Chair", i]) : this.vbC(i) && (this.fbC = e, this.Vi(t, t => {
                t?.IsValid() && (this.elm = t, this.IsStartSwing = !0)
            }))
        }
        StartRoleSwing(t, i, e = !1) {
            Time_1.Time.Now - this.LastEndSwingTime < SWING_INTERVAL_TIME || this.Hte && (this.IsSwinging ? Log_1
                .Log.CheckWarn() && Log_1.Log.Warn("Character", 42, "[CharacterSwing] 正在荡秋千", ["PbDataId", this
                    .Hte?.CreatureData.GetPbDataId()
                ], ["Chair", i]) : this.vbC(i) ? (this.fbC = e, e = this.Hte.CreatureData.GetPbDataId(), e =
                    ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(e), this.f0m(e, t, t => {
                        t?.IsValid() && (this.elm = t, this.IsStartSwing = !0)
                    })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42,
                    "[CharacterSwing] 椅子Entity或ChairController无效", ["PbDataId", this.Hte?.CreatureData
                        .GetPbDataId()
                    ], ["Chair", i]))
        }
        LeftStartSwing() {
            this.ilm(2)
        }
        ExitLoopSwing() {
            this.IsSwinging ? this.ilm(3) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 42,
                "[CharacterSwing] 重复退出荡秋千", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()])
        }
        LeftLoopSwing() {
            this.ilm(4), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[CharacterSwing] 退出荡秋千", [
                "Entity", this.Hte?.CreatureData.GetPbDataId()
            ]), this.Wrm(), this.Hte?.Actor.KuroSetMovementMode({
                Mode: 3,
                Context: "[CharacterSwingComponent.ExitSwing]"
            })
        }
        LeftEndSwing() {
            4 !== this.SwingState && 0 !== this.SwingState && this.LeftLoopSwing(), this.LastEndSwingTime = Time_1
                .Time.Now, this.ilm(0), this.elm = void 0, this.tlm = void 0, this.Hrm = void 0
        }
        pbC() {
            this.rRe = this.oRe?.MainAnimInstance, this.rRe?.LogicParams ? (this.Hte?.Actor.KuroSetMovementMode({
                Mode: 6,
                CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SWING,
                Context: "[CharacterSwingComponent.StartSwing]"
            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[CharacterSwing] 开始荡秋千", [
                "PbDataId", this.Hte?.CreatureData.GetPbDataId()
            ]), this.$rm(), this.ilm(1), this.fbC && this.ilm(2)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "Character", 42, "[CharacterSwing] 开始荡秋千失败，AnimInstance异常")
        }
        CbC() {
            this.rRe = this.oRe?.MainAnimInstance, this.rRe?.LogicParams ? (this.Hte?.Actor.KuroSetMovementMode({
                Mode: 6,
                CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SWING,
                Context: "[CharacterSwingComponent.StartSwing]"
            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[CharacterSwing] 开始荡秋千", [
                "Entity", this.Hte?.CreatureData.GetPbDataId()
            ]), this.$rm(), this.ilm(1), this.fbC && this.ilm(2)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "Character", 42, "[CharacterSwing] 开始荡秋千失败，AnimInstance异常")
        }
        $rm() {
            var t, i, e = this.Man?.Entity?.GetComponent(218);
            this.Man && e && (this.Man.Possess(this.Entity), this.Man.IgnoreCollision(), this.FTe(this.Man.Entity),
                i = this.Man.GetSitLocation(), (t = this.Man.GetForwardDirection())
                .Multiply(this.Hrm.StandUpMoveAwayDist, this.jrm), this.jrm.AdditionEqual(i), t.Rotation(this
                    .cie), this.Hte?.SetActorLocationAndRotation(this.jrm.ToUeVector(), this.cie.ToUeRotator(),
                    "[CharacterSwingComponent] SitOnChair", !1), this.Hte?.ClearInput(), i = this.Entity
                .GetComponent(191)
                ?.GetMeshTransform(), this.Qrm(e), i && this.Entity.GetComponent(191)
                ?.SetModelBuffer(i, this.Hrm.SitOnModelBufferTime), this.OJf(!0))
        }
        Wrm() {
            this.Man?.ResetCollision(), this.Man?.UnPossess(this.Entity), this.Man?.Entity && this.VTe(this.Man
                .Entity), this.Krm();
            var t = this.Entity.GetComponent(191)
                ?.GetMeshTransform();
            this.Hte?.SetActorLocation(this.jrm.ToUeVector(), "[CharacterSwingComponent] SitOnChair", !1), t && this
                .Entity.GetComponent(191)
                ?.SetModelBuffer(t, this.Hrm.StandUpModelBufferTime), TimerSystem_1.TimerSystem.Delay(() => {
                    this.OJf(!1)
                }, SWING_INTERVAL_TIME)
        }
        OJf(t) {
            t && !this.Lie?.HasTag(1453459227) && this.Lie?.AddTag(1453459227), !t && this.Lie?.HasTag(
                1453459227) && this.Lie?.RemoveTag(1453459227)
        }
        Qrm(t) {
            var i, e, r, s = t.GetInteractionMainActor()
                ?.GetActorByKey(this.Hrm.ReferenceActor);
            s?.SkeletalMeshComponent ? (this.tlm = s.SkeletalMeshComponent.GetAnimInstance(), i = FNameUtil_1
                .FNameUtil.GetDynamicFName(this.Hrm.AttachSocket), e = s.SkeletalMeshComponent
                .D_GetSocketTransform(i), r = t.ActorTransform.GetRelativeTransform(e), this.Mme
                .FromUeTransform(r), this.cz.FromUeVector(e.GetLocation()), this.cz.Equals(Vector_1.Vector
                    .ZeroVectorProxy) && (this.cz.DeepCopy(t.ActorLocationProxy), Log_1.Log.CheckWarn()) &&
                Log_1.Log.Warn("Character", 42, "[CharacterSwing] 找不到Socket", ["PbDataId", t?.CreatureData
                    .GetPbDataId()
                ], ["SocketName", i]), this.Hte.Actor.K2_AttachToComponent(s.SkeletalMeshComponent, i, 0, 2, 1,
                    !1), this.Hte.SetForbidSettingLocAndRot(!1, 1), this.Hte.Actor
                .D_K2_SetActorRelativeLocation(this.Hrm.AttachLocation.ToUeVector(), !1, void 0, !1), this.Hte
                .Actor.K2_SetActorRelativeRotation(this.Hrm.AttachRotator.ToUeRotator(), !1, void 0, !1), this
                .Hte.ResetAllCachedTime(), this.Hte.SetForbidSettingLocAndRot(!0, 1)) : (this.Wrm(), Log_1.Log
                .CheckError() && Log_1.Log.Error("Character", 42, "[CharacterSwing] 椅子ReferenceActor无效"))
        }
        Krm() {
            this.Hte.Actor.K2_DetachFromActor(1, 1, 1), this.Hte.SetForbidSettingLocAndRot(!1, 1), this.Hte.Actor
                .KuroSetMovementMode({
                    Mode: 3,
                    Context: "[CharacterDriveVehicleComponent.RestoreState]"
                })
        }
        FTe(t) {
            t = t.GetComponent(218);
            t && t.Entity && this.HTe(t, !0), this.Hte.Actor.CapsuleComponent.SetCollisionResponseToChannel(2, 0)
        }
        VTe(t) {
            this.Hte.Actor.CapsuleComponent.SetCollisionResponseToChannel(2, 2), t && (t = t.GetComponent(218)) && t
                .Entity && this.HTe(t, !1)
        }
        HTe(t, i) {
            var e = t.Entity.GetComponent(0)
                ?.GetPbDataId() ?? 0,
                e = ModelManager_1.ModelManager.CreatureModel.GetOwnerEntity(e);
            let r = void 0;
            r = e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e))
                ?.Valid ? e.Entity.GetComponent(218) : t;
            var e = (0, puerts_1.$ref)(void 0),
                s = (r.Owner.GetAttachedActors(e), (0, puerts_1.$unref)(e)),
                h = s.Num();
            for (let t = 0; t < h; ++t) {
                var a = s.Get(t),
                    o = (0, puerts_1.$ref)(void 0),
                    n = (a.GetAttachedActors(o), (0, puerts_1.$unref)(o)),
                    _ = n.Num();
                for (let t = 0; t < _; ++t) this.Hte.Actor.CapsuleComponent.IgnoreActorWhenMoving(n.Get(t), i)
            }
        }
        Vi(t, i) {
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_CharacterSwingConfig_C", () => {
                ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.BP_CharacterSwingConfig_C, t => {
                    this.Hrm || (this.Hrm = new SwingConfig), t?.IsValid() && this.Hrm.Init(t),
                        ResourceSystem_1.ResourceSystem.LoadAsync(this.Hrm.AnimMontagePath, UE
                            .AnimMontage, i)
                })
            })
        }
        f0m(i, e, r) {
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_RoleSwingConfig_C", () => {
                ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.BP_RoleSwingConfig_C, t => {
                    if ((this.Hrm || (this.Hrm = new SwingConfig), t?.IsValid()) && !this.Hrm
                        .InitRole(i, t)) return void(Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "Character", 42, "[CharacterSwing] DA读取角色秋千Montage配置失败", [
                            "roleId", i
                        ], ["daPath", e]));
                    ResourceSystem_1.ResourceSystem.LoadAsync(this.Hrm.AnimMontagePath, UE
                        .AnimMontage, r)
                })
            })
        }
        ilm(t) {
            if (this.rRe?.LogicParams && this.tlm)
                if (t === this.SwingState && 0 !== t) Log_1.Log.CheckError() && Log_1.Log.Error("Character", 42,
                    "[CharacterSwing] 重复设置荡秋千状态", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()], ["type",
                        CharacterSwingComponent_1.olm(t)
                    ]);
                else switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                        "[CharacterSwing] ChangeSwingState", ["PbDataId", this.Hte?.CreatureData.GetPbDataId()],
                        ["newType", CharacterSwingComponent_1.olm(t)], ["lastType", CharacterSwingComponent_1
                            .olm(this.SwingState)
                        ]), this.SwingState = t, this.IsSwinging = 0 !== t, this.rRe.LogicParams.bSwingState =
                    this.IsSwinging, this.rRe.LogicParams.SwingStateType = t) {
                    case 0:
                        this.tlm.Montage_Stop(1);
                        break;
                    case 1:
                        this.tlm.Montage_Play(this.elm);
                        break;
                    case 2:
                    case 3:
                        break;
                    case 4:
                        this.tlm.Montage_JumpToSection(CharacterNameDefines_1.CharacterNameDefines.END_SECTION,
                            this.elm)
                } else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 42,
                    "[CharacterSwing] 秋千状态切换失败，AnimInstance异常")
        }
        vbC(t) {
            var i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t),
                e = i?.Entity,
                r = e?.GetComponent(213),
                s = e?.GetComponent(218);
            return this.Man = r?.GetSubEntityInteractLogicController(), !!(e && r && s && this.Man) && (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Character", 42, "[CharacterSwing] 拿到荡秋千椅子", ["ChairEntity", i
                    ?.Entity?.Id
                ], ["ChairPbDataId", t]), !0)
        }
        static olm(t) {
            switch (t) {
                case 0:
                    return "None";
                case 1:
                    return "进入荡秋千";
                case 2:
                    return "荡秋千中";
                case 3:
                    return "预备离开秋千";
                case 4:
                    return "退出荡秋千";
                default:
                    return ""
            }
            return ""
        }
    };
CharacterSwingComponent = CharacterSwingComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(336)],
    CharacterSwingComponent), exports.CharacterSwingComponent = CharacterSwingComponent;
//# sourceMappingURL=CharacterSwingComponent.js.map
