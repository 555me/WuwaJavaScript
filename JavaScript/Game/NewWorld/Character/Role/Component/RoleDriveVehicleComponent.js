"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s) {
    var h, o = arguments.length,
        r = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(h = t[n]) && (r = (o < 3 ? h(r) : 3 < o ? h(e, i, r) : h(e, i)) ||
            r);
    return 3 < o && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDriveVehicleComponent = void 0;
const RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Quat_1 = require("../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FormationAttributeController_1 = require("../../../../Module/Abilities/FormationAttributeController"),
    InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController"),
    CombatLog_1 = require("../../../../Utils/CombatLog"),
    GravityUtils_1 = require("../../../../Utils/GravityUtils"),
    BasePlatform_1 = require("../../../Common/BasePlatform"),
    VehicleConfig_1 = require("../../../Vehicle/Common/VehicleConfig"),
    FollowUtils_1 = require("../../Common/Component/Abilities/Follow/FollowUtils"),
    CharacterActionComponent_1 = require("../../Common/Component/Action/CharacterActionComponent"),
    CharacterDriveVehicleComponent_1 = require("../../Common/Component/CharacterDriveVehicleComponent"),
    STAND_UP_EXIT_DELAY_TIME = 1700;
let RoleDriveVehicleComponent = class RoleDriveVehicleComponent extends CharacterDriveVehicleComponent_1
    .CharacterDriveVehicleComponent {
        constructor() {
            super(...arguments), this.ParaglidingDelayHandle = void 0, this.PlatformActorToIgnore = void 0, this
                .GuaranteeBounceSkillEndHandle = void 0, this.AddMoveHandle = 0, this.SwimDelayHandle = void 0, this
                .OnParaglidingDelayFinish = () => {
                    var t;
                    this.Entity?.Valid && (this.ParaglidingDelayHandle = void 0, this.TagComp?.RemoveTag(-
                            1747001544), t = this.ActorComp.CreatureData.GetPlayerId(), ((ModelManager_1
                                .ModelManager.SceneTeamModel.GetTeamItem(t, {
                                    ParamType: 2,
                                    IsControl: !0
                                })
                                ?.EntityHandle?.Entity)
                            ?.GetComponent(192))
                        ?.TrySetGlide())
                }, this.GuaranteeBounceSkillEnd = () => {
                    this.Entity?.Valid && (this.GuaranteeBounceSkillEndHandle = void 0, EventSystem_1.EventSystem
                        .Has(EventDefine_1.EEventName.OnSkillEnd, this.OnBounceSkillEnd)) && (EventSystem_1
                        .EventSystem.Remove(EventDefine_1.EEventName.OnSkillEnd, this.OnBounceSkillEnd), this
                        .RestoreSwimAndCollision())
                }, this.OnBounceSkillEnd = (t, e) => {
                    var i;
                    e === CharacterActionComponent_1.LEAVE_VEHICLE_BOUNCE_SKILL_ID && (EventSystem_1.EventSystem
                        .Remove(EventDefine_1.EEventName.OnSkillEnd, this.OnBounceSkillEnd), Quat_1.Quat
                        .FindBetween(this.ActorComp.ActorUpProxy, this.MoveComp.GravityUp, this.TmpQuat), e =
                        Quat_1.Quat.Create(), this.TmpQuat.Multiply(this.ActorComp.ActorQuatProxy, e), i =
                        Rotator_1.Rotator.Create(), e.Rotator(i), this.ActorComp.SetActorRotation(i
                        .ToUeRotator(), "LeaveVehicle.BounceSkillEnd"), this.GuaranteeBounceSkillEndHandle) && (
                        TimerSystem_1.TimerSystem.Remove(this.GuaranteeBounceSkillEndHandle), this
                        .GuaranteeBounceSkillEndHandle = void 0, this.RestoreSwimAndCollision())
                }, this.lFm = (t, e) => {
                    e && this.VehicleInfo && (CombatLog_1.CombatLog.Info("Vehicle", this.Entity, "角色被抓取请求离开载具"),
                        this.TryLeaveAndDisableVehicle("RoleDriveVehicleComponent.OnCaughtTagChange", !0))
                }, this.OYm = t => {
                    this._Fm() && this.VehicleInfo && !t && (CombatLog_1.CombatLog.Info("Vehicle", this.Entity,
                        "角色被冻结结束请求离开载具"), this.TryLeaveAndDisableVehicle(
                        "RoleDriveVehicleComponent.OnFrozenChange", !0))
                }, this.OnCharBeHitAnim = () => {
                    !this.VehicleInfo || this.TagComp?.HasTag(-1988938205) || (CombatLog_1.CombatLog.Info("Vehicle",
                        this.Entity, "角色被伤害请求离开载具"), this.TryLeaveAndDisableVehicle(
                        "RoleDriveVehicleComponent.OnCharBeHitAnim", !0))
                }, this.OnRoleDead = () => {
                    this.VehicleInfo && this.TryLeaveAndDisableVehicle("RoleDriveVehicleComponent.OnRoleDead", !0)
                }, this.OnBanMotorTag = (t, e) => {
                    this.VehicleEntity && e && (ControllerHolder_1.ControllerHolder.CreatureController
                        .SetEntityEnable(this.VehicleEntity, !1, "禁用摩托", !0), e = this.VehicleEntity
                        .GetComponent(250)) && e.TryLeaveAllAtOnce(0, "OnBanMotorTag")
                }, this.OnEnterOrExitUnopenedArea = t => {
                    t ? this.TagComp?.AddTag(1558395960) : this.TagComp?.RemoveTag(1558395960)
                }, this.OnMoveStateChanged = (t, e) => {
                    this.ForceStopAddMove()
                }
        }
        OnStart() {
            return !!super.OnStart() && (EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1
                    .EEventName.CharOnUnifiedMoveStateChanged, this.OnMoveStateChanged), EventSystem_1
                .EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnEnterOrExitUnopenedArea, this
                    .OnEnterOrExitUnopenedArea), !0)
        }
        OnTick(t) {
            super.OnTick(t), this.IsOnVehicle || (t = this.ActorComp.Actor.BasedMovement, BasePlatform_1
                .BasePlatformController.GetBasePlatformByBasedMovementInfo(t) instanceof BasePlatform_1
                .VehicleBasePlatform ? this.SetWaterEffect(!1) : this.SetWaterEffect(!0))
        }
        OnEnd() {
            return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .CharOnUnifiedMoveStateChanged, this.OnMoveStateChanged), EventSystem_1.EventSystem
                .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnEnterOrExitUnopenedArea, this
                    .OnEnterOrExitUnopenedArea), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSkillEnd,
                    this.OnBounceSkillEnd) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillEnd,
                    this.OnBounceSkillEnd), this.ParaglidingDelayHandle && TimerSystem_1.TimerSystem.Remove(this
                    .ParaglidingDelayHandle), this.ParaglidingDelayHandle = void 0, this
                .GuaranteeBounceSkillEndHandle && TimerSystem_1.TimerSystem.Remove(this
                    .GuaranteeBounceSkillEndHandle), this.GuaranteeBounceSkillEndHandle = void 0, super.OnEnd()
        }
        LeaveVehiclePerform(t) {
            switch (t.ExitType) {
                case 0:
                    super.LeaveVehiclePerform(t), this.JumpToAirAndParagliding(t);
                    break;
                case 1:
                    this.LeaveVehiclePerformStandUp(t);
                    break;
                case 2:
                    this.TagComp.AddTag(-1266260958), this.TagComp.AddTag(170413930), this.IsLeavingVehicle = !0,
                        InputDistributeController_1.InputDistributeController.RefreshInputTag(), TimerSystem_1
                        .TimerSystem.Delay(() => {
                            super.LeaveVehiclePerform(t), InputDistributeController_1.InputDistributeController
                                .RefreshInputTag(), this.TagComp?.RemoveTag(170413930)
                        }, STAND_UP_EXIT_DELAY_TIME);
                    break;
                default:
                    super.LeaveVehiclePerform(t)
            }
        }
        LeaveVehiclePerformStandUp(t) {
            "Motorcycle" === t.VehicleType ? (super.LeaveVehiclePerform(t), this
                    .LeaveVehiclePerformStandUpMotorcycle(t)) : super.LeaveVehiclePerform(t), Quat_1.Quat
                .FindBetween(this.ActorComp.ActorUpProxy, this.MoveComp.GravityUp, this.TmpQuat);
            var t = this.Entity.GetComponent(191),
                e = Quat_1.Quat.Create(),
                i = (this.TmpQuat.Multiply(this.ActorComp.ActorQuatProxy, e), Rotator_1.Rotator.Create());
            e.Rotator(i), t ? t.SetLocationAndRotatorWithModelBuffer(this.ActorComp.ActorLocation, i.ToUeRotator(),
                300, "LeaveVehicle.StandUp") : this.ActorComp.SetActorRotation(i.ToUeRotator(),
                "LeaveVehicle.StandUp")
        }
        LeaveVehiclePerformStandUpMotorcycle(t) {
            var e, i, s = t.VehicleEntity?.GetComponent(251),
                t = t.VehicleEntity?.GetComponent(272);
            s && t && (e = t.LaunchSpeedFadeTime, i = t.LaunchSpeedFadeCurve, t = t.LaunchVehicleSpeedAddRatio, this
                .TmpVector1.FromUeVector(s.ActorVelocityProxy), this.TmpVector1.MultiplyEqual(t), GravityUtils_1
                .GravityUtils.GetZnInGravityForActor(this.ActorComp, this.TmpVector1) < 0 && GravityUtils_1
                .GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp, this.TmpVector1), this.TmpVector1
                .IsNearlyZero() || (this.AddMoveHandle = this.MoveComp.SetAddMoveWorld(this.TmpVector1
                    .ToUeVector(), e, i, this.AddMoveHandle, void 0, void 0 === i ? 3 : 0)))
        }
        async JumpToAirAndParagliding(t) {
            var e, i, s, h, o = t.PassengerEntity?.GetComponent(2);
            o && (o.Actor.KuroSetMovementMode({
                Mode: 3,
                Context: "[RoleDriveVehicleComponent.JumpToAirAndParagliding]"
            }), o = t.VehicleEntity?.GetComponent(250)) && (h = (o.Config?.BounceTime ?? VehicleConfig_1
                    .DEFAULT_BOUNCE_TIME) * MathUtils_1.MathUtils.MillisecondToSecond, s = o.Config
                ?.BounceHeight ?? VehicleConfig_1.DEFAULT_BOUNCE_HEIGHT, e = o.Config?.BounceCurve ??
                VehicleConfig_1.DEFAULT_BOUNCE_CURVE, i = this.Entity.GetComponent(31), o?.GetVehicleVelocity(
                    this.TmpVector1), this.TmpVector1.MultiplyEqual(.5 * h), GravityUtils_1.GravityUtils
                .ConvertToPlanarVectorForActor(this.ActorComp, this.TmpVector1), await i
                ?.StartBounceWithHorizontalOffset(s, this.TmpVector1, h, e)) && this.Entity?.Valid && (
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillEnd, this.OnBounceSkillEnd),
                "NpcVehicle" === o.VehicleType ? (i = t.VehicleEntity?.GetComponent(3), this
                    .PlatformActorToIgnore = i?.Actor) : (s = t.VehicleEntity?.GetComponent(251), this
                    .PlatformActorToIgnore = s?.Actor.PlatformActor), this.PlatformActorToIgnore?.IsValid() &&
                this.ActorComp?.Actor.IgnoreActorWhenMoving(this.PlatformActorToIgnore, !0, !0), h = o.Config
                ?.ParaglidingDelayTime ?? VehicleConfig_1.PARAGLIDING_DELAY_MILISECONDS, this.TagComp?.AddTag(-
                    1747001544), this.ParaglidingDelayHandle = TimerSystem_1.TimerSystem.Delay(this
                    .OnParaglidingDelayFinish, h), this.GuaranteeBounceSkillEndHandle = TimerSystem_1
                .TimerSystem.Delay(this.GuaranteeBounceSkillEnd, h))
        }
        RestoreSwimAndCollision() {
            this.Entity?.Valid && this.PlatformActorToIgnore?.IsValid() && (this.ActorComp?.Actor
                .IgnoreActorWhenMoving(this.PlatformActorToIgnore, !1, !0), this.PlatformActorToIgnore = void 0)
        }
        ChangeCurrentState() {
            var t = this.Entity.GetComponent(45);
            800001 !== t.GetSkillIdWithGroupId(2) && t?.EndOwnerAndFollowSkills(), this.ForceStopAddMove(),
                EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnBeforeCharActionWithTarget, 2), this.TagComp?.RemoveTag(-1523054094), this.TagComp.AddTag(
                    525255941), this.TagComp?.AddTag(464607714), this.SwimDelayHandle && (TimerSystem_1.TimerSystem
                    .Remove(this.SwimDelayHandle), this.SwimDelayHandle = void 0), super.ChangeCurrentState()
        }
        RestoreState() {
            super.RestoreState(), 2 === this.VehicleInfo?.ExitType && (this.ActorComp.Actor.KuroSetMovementMode({
                    Mode: 1,
                    Context: "[CharacterDriveVehicleComponent.RestoreState]"
                }), --this.ActorComp.MoveComp.GroundedTimeUe), this.SwimDelayHandle && (TimerSystem_1.TimerSystem
                    .Remove(this.SwimDelayHandle), this.SwimDelayHandle = void 0), 0 !== this.VehicleInfo
                ?.ExitType ? this.TagComp.RemoveTag(464607714) : this.SwimDelayHandle = TimerSystem_1.TimerSystem
                .Delay(() => {
                    this.TagComp.RemoveTag(464607714), this.SwimDelayHandle = void 0
                }, VehicleConfig_1.PARAGLIDING_DELAY_MILISECONDS), this.TagComp.RemoveTag(525255941)
        }
        ListenAutoLeave() {
            super.ListenAutoLeave(), this.BuffComp?.HasBuffAuthority() && (this.TagComp?.AddTagAddOrRemoveListener(-
                    648310348, this.lFm), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1
                    .EEventName.CharAfterFrozenChange, this.OYm), EventSystem_1.EventSystem.AddWithTarget(this
                    .Entity, EventDefine_1.EEventName.CharBeHitAnim, this.OnCharBeHitAnim)), this.ActorComp
                ?.IsRoleAndCtrlByMe && EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                    .CharOnRoleDeadTargetSelf, this.OnRoleDead), "Motorcycle" === this.VehicleType && this.TagComp
                ?.AddTagAddOrRemoveListener(379437700, this.OnBanMotorTag)
        }
        RemoveListenAutoLeave() {
            super.RemoveListenAutoLeave(), this.BuffComp?.HasBuffAuthority() && (this.TagComp
                    ?.RemoveTagAddOrRemoveListener(-648310348, this.lFm), EventSystem_1.EventSystem
                    .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharAfterFrozenChange, this.OYm),
                    EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharBeHitAnim,
                        this.OnCharBeHitAnim)), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1
                    .EEventName.CharOnRoleDeadTargetSelf, this.OnRoleDead) && EventSystem_1.EventSystem
                .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf, this.OnRoleDead),
                "Motorcycle" === this.VehicleType && this.TagComp?.RemoveTagAddOrRemoveListener(379437700, this
                    .OnBanMotorTag)
        }
        _Fm() {
            return FormationAttributeController_1.FormationAttributeController.GetValue(16) <= 0
        }
        TryLeaveAndDisableVehicle(t, e = !1) {
            var i, s;
            this.VehicleInfo && "Motorcycle" === this.VehicleInfo.VehicleType && ((i = this.VehicleInfo
                .VehicleEntity) ? (CombatLog_1.CombatLog.Info("Vehicle", this.Entity, t + ":请求离开载具"), s = i
                .GetComponent(250), e ? s?.TryLeaveAtOnce(this.Entity, 1, t) : s?.TryLeave(this.Entity, 1),
                FollowUtils_1.FollowUtils.GetPlayerFollowVehicle(ModelManager_1.ModelManager.CreatureModel
                    .GetPlayerId(), "Motorcycle")
                ?.Entity?.Id === i.Id && ControllerHolder_1.ControllerHolder.CreatureController
                .SetEntityEnable(i, !1, t, !0)) : CombatLog_1.CombatLog.Error("Vehicle", this.Entity, t +
                ":请求离开载具失败"))
        }
        ForceStopAddMove() {
            this.MoveComp?.StopAddMove(this.AddMoveHandle), this.AddMoveHandle = 0
        }
    };
RoleDriveVehicleComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(247)], RoleDriveVehicleComponent),
    exports.RoleDriveVehicleComponent = RoleDriveVehicleComponent;
//# sourceMappingURL=RoleDriveVehicleComponent.js.map
