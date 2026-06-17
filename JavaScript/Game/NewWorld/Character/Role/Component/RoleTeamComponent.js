"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s) {
    var o, h = arguments.length,
        a = h < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, i, s);
    else
        for (var r = e.length - 1; 0 <= r; r--)(o = e[r]) && (a = (h < 3 ? o(a) : 3 < h ? o(t, i, a) : o(t, i)) ||
            a);
    return 3 < h && a && Object.defineProperty(t, i, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleTeamComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TickProcessSystem_1 = require("../../../../../Core/Tick/TickProcessSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    Quat_1 = require("../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    CameraController_1 = require("../../../../Camera/CameraController"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FormationDataController_1 = require("../../../../Module/Abilities/FormationDataController"),
    BattleUiDefine_1 = require("../../../../Module/BattleUi/BattleUiDefine"),
    SceneTeamDefine_1 = require("../../../../Module/SceneTeam/SceneTeamDefine"),
    UiCameraAnimationManager_1 = require("../../../../Module/UiCameraAnimation/UiCameraAnimationManager"),
    EffectUtil_1 = require("../../../../Utils/EffectUtil"),
    CharacterNameDefines_1 = require("../../Common/CharacterNameDefines"),
    CharacterBuffIds_1 = require("../../Common/Component/Abilities/CharacterBuffIds"),
    CharacterUnifiedStateComponent_1 = require("../../Common/Component/Abilities/CharacterUnifiedStateComponent"),
    CharacterUnifiedStateTypes_1 = require("../../Common/Component/Abilities/CharacterUnifiedStateTypes"),
    RoleInheritComponent_1 = require("./RoleInheritComponent");
let RoleTeamComponent = class RoleTeamComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.Hte = void 0, this.m1t = void 0, this.Xte = void 0, this.mBe = void 0, this
            .c8g = void 0, this.Mrn = void 0, this.cBe = void 0, this.Ern = void 0, this.Gce = void 0, this
            .Nce = void 0, this.cZr = void 0, this.xGl = void 0, this.wGl = void 0, this._du = void 0, this
            .BGl = void 0, this._pn = void 0, this.uwl = void 0, this.Srn = void 0, this.yrn = void 0, this
            .Irn = -1, this.wCl = void 0, this.GoBattleSkill = !1, this.Trn = void 0, this.Lrn = void 0, this
            .DSa = 0, this.Drn = void 0, this.X6u = !1, this.trC = !1, this.cz = Vector_1.Vector.Create(), this
            .cie = Rotator_1.Rotator.Create(), this.e7o = Quat_1.Quat.Create(), this.E5g = () => {
                TimerSystem_1.TimerSystem.Next(() => {
                    this.brn()
                })
            }
    }
    OnInit(e) {
        return this.m1t = this.Entity.GetComponent(188), this.Xte = this.Entity.GetComponent(221), this.Hte =
            this.Entity.GetComponent(3), this.mBe = this.Entity.GetComponent(189), this.c8g = this.Entity
            .GetComponent(41), this.Mrn = this.Entity.GetComponent(106), this.cBe = this.Entity.GetComponent(
            45), this.Ern = this.Entity.GetComponent(108), this.Gce = this.Entity.GetComponent(192), this.Nce =
            this.Entity.GetComponent(69), this.cZr = this.Entity.GetComponent(36), this.xGl = this.Entity
            .GetComponent(72), this.wGl = this.Entity.GetComponent(73), this._du = this.Entity.GetComponent(60),
            this.BGl = this.Entity.GetComponent(110), this.uwl = this.Entity.GetComponent(246), this._pn = this
            .Entity.GetComponent(75), !0
    }
    OnStart() {
        var e = EffectUtil_1.EffectUtil.GetEffectPath(SceneTeamDefine_1.GO_BATTLE_MATERIAL),
            e = (ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.PD_CharacterControllerDataGroup_C, e => {
                e && (this.Srn = e)
            }), EffectUtil_1.EffectUtil.GetEffectPath(SceneTeamDefine_1.GO_DOWN_MATERIAL));
        return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.PD_CharacterControllerData_C, e => {
            e && (this.yrn = e)
        }), !0
    }
    OnPostActivate() {
        this.irC(), this.trC && (this.trC = !1, this.rrC())
    }
    OnEnd() {
        return this.Rrn(), !0
    }
    Rrn() {
        this.Trn?.EndTask(), this.Trn = void 0, this.Lrn?.EndTask(), this.Lrn = void 0, this.Drn && (
            TimerSystem_1.TimerSystem.Remove(this.Drn), this.Drn = void 0)
    }
    NeedSyncTransform() {
        return !this.X6u
    }
    static OnChangeRole(e, t, i, s, o, h, a) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48, "执行战斗换人", ["Last", e?.Id], ["New", t.Id]);
        var r = e?.Entity?.GetComponent(103),
            t = t.Entity.GetComponent(103),
            n = ModelManager_1.ModelManager.SceneTeamModel.CurrentGroupType ?? 0,
            n = SceneTeamDefine_1.needInheritTypeSet.has(n),
            _ = r?.cBe;
        if (o && _ && _.CurrentSkill && !_.IsMainSkillReadyEnd) {
            let e = _.SkillTarget;
            !e && FormationDataController_1.FormationDataController.GlobalIsInFight && ((o = r.cZr)
                ?.DetectSoftLockTarget({}), e = o?.GetCurrentTarget());
            _ = r.m1t;
            e && _?.HasBuffAuthority() && _.AddBuff(CharacterBuffIds_1.buffId.GoDown, {
                InstigatorId: _.CreatureDataId,
                Reason: "战斗换人"
            })
        }
        let m = !1,
            l = !1;
        o = r?.Xte, o && (l = o.HasTag(504239013) || o.HasTag(855966206), m = o.HasAllTag([40422668, -
            959917199])), t.Urn(), r && r !== t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48,
                "角色下场", ["Entity", r.Entity?.Id]), GlobalData_1.GlobalData.GameInstance && GlobalData_1
            .GlobalData.BpEventManager.当换人完成时.Broadcast(), t.xGl?.SetDataFromOldRole(e), t.wGl
            ?.SetDataFromOldRole(e), t._du?.SetDataFromOldRole(e), t.BGl?.SetDataFromOldRole(e), r.wGl
            ?.ClearTarget(), r.ClearMovePlatformAttach(), !n && r.Xte.HasTag(1144073280) || r.cBe
            .StopGroup1Skill("RoleTeamComponent.OnChangeRole"), _ = r.Xte.HasTag(-1371021686) && !r.cBe
            .IsMainSkillReadyEnd, RoleInheritComponent_1.RoleInheritComponent.StateInherit(r.Mrn, t.Mrn, t
                .Ern.IsInQte ? 1 : 0, _), r.Arn(n), r.Prn(s)), o = l || a || n;
        t.xrn(e, m, h, o), t.wrn(!l && i)
    }
    Urn() {
        var e = Global_1.Global.CharacterController,
            t = this.Hte.Actor;
        e.Pawn !== t && (t.Mesh.AddTickPrerequisiteActor(e), e.Possess(t), this.Gce.StopMove(!1,
            "RoleTeamComponent.PerformPossess"), this.Nce?.Active || this.Nce?.SetActive(!0))
    }
    xrn(e, t, i, s) {
        this.X6u = !1;
        var o = void 0 === e;
        ModelManager_1.ModelManager.AutoRunModel?.IsInLogicTreeGmMode() ? (Log_1.Log.CheckInfo() && Log_1.Log
                .Info("SceneTeam", 48, "人物上场，GM推进中，继承位置"), this.InheritTransform(o, e)) : i ? s ? (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("SceneTeam", 48, "人物上场，强制继承位置"), this.InheritTransform(o, e)) :
            this.Ern.IsInQte ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48, "人物上场，角色QTE中，不更新位置") : (
                i = e?.Entity?.GetComponent(221))
            ?.HasAnyTag([-1388400236, -2100129479, 1144073280, -2044964178]) ? (Log_1.Log.CheckInfo() && Log_1
                .Log.Info("SceneTeam", 48, "人物上场，上个角色还在场，进行寻点"), s = !!t || !i.HasTag(1788158005) && i.HasTag(
                    40422668), this.Entity.GetComponent(108)
                .SetQtePosition({
                    Rotate: s ? SceneTeamDefine_1.SPECIAL_CHANGE_ANGLE_AIR : SceneTeamDefine_1
                        .SPECIAL_CHANGE_ANGLE_LAND,
                    Length: s ? SceneTeamDefine_1.SPECIAL_CHANGE_DIS_AIR : SceneTeamDefine_1
                        .SPECIAL_CHANGE_DIS_LAND,
                    Height: s ? SceneTeamDefine_1.SPECIAL_CHANGE_HEIGHT_AIR : SceneTeamDefine_1
                        .SPECIAL_CHANGE_HEIGHT_LAND,
                    ReferenceTarget: !1,
                    QteType: s ? 1 : 0
                }), this.Gce?.ActorComp?.Actor.KuroSetMovementMode({
                    Mode: s ? 3 : 1,
                    Context: "[RoleTeamComponent.RefreshPosition]"
                })) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48, "人物上场，上个角色不在场，继承位置"), this
                .InheritTransform(o, e)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48,
                "人物上场，不允许改变位置")
    }
    InheritTransform(e = !1, t = void 0) {
        this.X6u = !0;
        var i = ModelManager_1.ModelManager.SceneTeamModel.GetSpawnTransform();
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneTeam", 48, "继承位置失败，获取角色Transform为空"), !1;
        this.Entity.GetComponent(246)
            ?.IsOnVehicle || (this.Gce.IsStandardGravity ? i.SetRotation(new UE.Rotator(0, i.Rotator()
                    .Yaw, 0)
                .Quaternion()) : (this.e7o.FromUeQuat(i.GetRotation()), this.e7o.RotateVector(Vector_1
                .Vector.ForwardVectorProxy, this.cz), MathUtils_1.MathUtils.LookRotationUpFirst(this.cz,
                this.Gce.GravityUp, this.cie), this.cie.Quaternion(this.e7o), i.SetRotation(this.e7o
                .ToUeQuat()))), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48, "继承位置", ["Location", i
                .GetLocation()
            ]), this.Hte.SetActorTransform(i, "换人.上场", !1), e && this.Hte.SetInputFacing(this.Hte
                .ActorForwardProxy), ModelManager_1.ModelManager.SceneTeamModel.SetLastTransform(void 0);
        i = this.mBe, e = t?.Valid ? t.Entity.GetComponent(41) : void 0, e = !!e?.Valid && e.WasNearGround;
        return i.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && ModelManager_1
            .ModelManager.SceneTeamModel.LastEntityIsOnGround ? this.Brn("换人.地面修正", t) : i.MoveState ===
            CharacterUnifiedStateTypes_1.ECharMoveState.Slide || i.MoveState === CharacterUnifiedStateTypes_1
            .ECharMoveState.NormalSki ? this.Brn("换人.滑行修正", t) : (e || this.c8g?.InFloatingState) && this.Brn(
                "换人.悬浮修正", t), !0
    }
    Brn(e, t = void 0) {
        let i = 0;
        var s = t?.Valid ? t.Entity.GetComponent(41) : void 0;
        s?.Valid && s.WasNearGround && ((t = t.Entity.GetComponent(3))
                ?.Valid && (i = this.Hte.HalfHeight - t.HalfHeight), i -= s.WasNearGroundDist), this.Hte
            .FixSwitchLocation(e, !0, !0, i)
    }
    wrn(e) {
        var t, i, s;
        this.Ern.IsInQte ? this.GoBattleSkill = !1 : (s = this.Xte.HasTag(1949807524), this.cZr
            .DetectSoftLockTarget({}), t = void 0 !== this.cZr.GetCurrentTarget(), i = this.Xte.HasTag(-
                1207177910), this.GoBattleSkill = s || e && i && t), this.Rrn();
        for (const o of CharacterUnifiedStateComponent_1.outGameRoleTags) this.Xte.RemoveTag(o);
        this.SetTeamTag(0), !ModelManager_1.ModelManager.PlotModel.InSeamlessFormation ? this.Entity
            .EnableByKey(1, !0) : this.Entity.DisableByKey(1, !0), EventSystem_1.EventSystem.EmitWithTarget(this
                .Entity, EventDefine_1.EEventName.OnRoleGoUpEnable), TickProcessSystem_1.TickProcessSystem
            .RegisterOnceTickProcess(5, !0, this.E5g), this.Hte.KuroMoveAlongFloor(Vector_1.Vector.ZeroVector,
                0, "GoBattle"), UiCameraAnimationManager_1.UiCameraAnimationManager.IsActivate() ||
            CameraController_1.CameraController.ExitCameraMode(2), this.GoBattleSkill && (s = this.mBe
                .PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air, e = this.mBe
                .PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Floating && !this.c8g
                ?.IsNearGround, this.Hte.Actor.FightCommand(s || e)), EventSystem_1.EventSystem.EmitWithTarget(
                this.Entity, EventDefine_1.EEventName.OnRoleGoUp)
    }
    brn() {
        var e, t;
        this.Entity.Active && (3 === ModelManager_1.ModelManager.SceneTeamModel.CurrentGroupType ? (t = this
            .Entity.GetComponent(0)
            .GetRoleId(), t = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(t), (e =
                ModelManager_1.ModelManager.PlotModel.GoBattleMaterial) && ModelManager_1.ModelManager
            .RoleModel.IsMainRole(t) && this.Hte.Actor.CharRenderingComponent.AddMaterialControllerData(
                e)) : (this.Srn && this.Hte.Actor.CharRenderingComponent.AddMaterialControllerDataGroup(
                this.Srn), t = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World,
                this.Hte.ActorTransform, SceneTeamDefine_1.GO_BATTLE_EFFECT,
                "[RoleTeamComponent.SpawnGoBattleMaterial]", new EffectContext_1.EffectContext(this
                    .Entity.Id)), EffectSystem_1.EffectSystem.SetAdditionTimeScale(15, t, ModelManager_1
                .ModelManager.CharacterModel.InverseSelfCenteredTimeDilation), EffectSystem_1
            .EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.GetEffectActor(t)
            .K2_AttachToComponent(this.Hte.SkeletalMesh, FNameUtil_1.FNameUtil.NONE, 2, 2, 2, !0)))
    }
    Arn(e) {
        var t = this.Xte?.HasTag(1144073280),
            i = this.Xte?.HasTag(-2044964178);
        e || !t && !i ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48, "角色下场，立即隐藏"), this.SetTeamTag(
                2), this.Entity.DisableByKey(1, !0), this.Hte.RestoreDefaultController(), this.Gce
            ?.StopAllAddMove(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1
                .EEventName.OnRoleGoDownFinish)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48,
            "角色下场，等待切人不隐藏Tag、硬直时间Tag移除再隐藏角色"), t && !this.Trn && (this.Trn = this.Xte
            .ListenForTagAddOrRemove(1144073280, (e, t) => {
                t || (this.Trn?.EndTask(), this.Trn = void 0, this.qrn())
            })), i && !this.Lrn && (this.Lrn = this.Xte.ListenForTagAddOrRemove(-2044964178, (e, t) => {
            t || (this.Lrn?.EndTask(), this.Lrn = void 0, this.qrn())
        })), this.SetTeamTag(1), this.Hte.RestoreDefaultController(), this.Gce?.StopAllAddMove())
    }
    qrn() {
        var e = !this.Trn && !this.Lrn;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48, "角色下场，尝试隐藏角色", ["CanGoDown", e]), e &&
            ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Id !== this.Entity.Id && this
            .DisableRoleWithEffect()
    }
    InterruptDisableWithEffect() {
        this.Drn && (TimerSystem_1.TimerSystem.Remove(this.Drn), this.Drn = void 0);
        var e = this.DSa;
        e && (this.Hte.Actor.CharRenderingComponent.RemoveMaterialControllerData(e), this.DSa = 0)
    }
    DisableRoleWithEffect() {
        this.Drn ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48, "角色下场，正在播放特效等待隐藏") : (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("SceneTeam", 48, "角色下场，播放特效后再隐藏"), this.yrn && (this.DSa = this
                .Hte.Actor.CharRenderingComponent.AddMaterialControllerData(this.yrn)), this.Drn =
            TimerSystem_1.TimerSystem.Delay(() => {
                    this.Drn = void 0, this.BCl()
                }, SceneTeamDefine_1.EFFECT_DELAY_QUIT, void 0, void 0, !0, ModelManager_1.ModelManager
                .CharacterModel.InverseSelfCenteredTimeDilation), ModelManager_1.ModelManager.GameModeModel
            .IsMulti && ControllerHolder_1.ControllerHolder.SceneTeamController.RoleGoDownPush(this.Entity))
    }
    DisableRoleWithoutEffect() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48, "角色下场，立刻隐藏"), this.Drn && (TimerSystem_1
                .TimerSystem.Remove(this.Drn), this.Drn = void 0), this.BCl(), ModelManager_1.ModelManager
            .GameModeModel.IsMulti && ControllerHolder_1.ControllerHolder.SceneTeamController.RoleGoDownPush(
                this.Entity)
    }
    BCl() {
        var e = this.DSa;
        e && (this.Hte.Actor.CharRenderingComponent.RemoveMaterialControllerData(e), this.DSa = 0), this.cBe
            .StopAllSkills("RoleTeamComponent.DisableRole"), this.QQa(!1), this.SetTeamTag(2), this.Gce
            .CharacterMovement?.SetDefaultMovementMode(), this.Entity.DisableByKey(1, !0), EventSystem_1
            .EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnRoleGoDownFinish)
    }
    Prn(e) {
        var t = e * BattleUiDefine_1.SECOND_TO_MILLISECOND;
        this.Irn = t + Time_1.Time.PlayerWorldTime, EventSystem_1.EventSystem.EmitWithTarget(this.Entity,
            EventDefine_1.EEventName.OnChangeRoleCoolDownChanged, e)
    }
    IsChangeRoleCoolDown() {
        return 0 < this.GetChangeRoleCoolDown() || !(this.Irn = -1)
    }
    GetChangeRoleCoolDown() {
        return 0 < this.Irn ? this.Irn - Time_1.Time.PlayerWorldTime : -1
    }
    SetTeamTag(e) {
        this.wCl = e, this.Entity.IsInit && this.irC()
    }
    irC() {
        if (void 0 !== this.wCl) switch (this.wCl) {
            case 0:
                this.Xte.AddTag(-1384309247), this.QQa(!1), this.Xte.HasTag(-1207177910) && this.Xte
                    .RemoveTag(-1207177910), this.Xte.HasTag(-1388400236) && this.Xte.RemoveTag(-
                    1388400236);
                break;
            case 1:
                this.Xte.AddTag(-1388400236), this.QQa(!0), this.Xte.HasTag(-1207177910) && this.Xte
                    .RemoveTag(-1207177910), this.Xte.HasTag(-1384309247) && this.Xte.RemoveTag(-
                    1384309247);
                break;
            case 2:
                this.Hte.IsAutonomousProxy && this.Xte.AddTag(-1207177910), this.Xte.HasTag(-1384309247) &&
                    this.Xte.RemoveTag(-1384309247), this.Xte.HasTag(-1388400236) && this.Xte.RemoveTag(-
                        1388400236)
        }
    }
    GetTeamState() {
        return this.wCl
    }
    QQa(e) {
        e ? this.Xte?.AddTag(85148660) : this.Xte?.RemoveTag(85148660)
    }
    OutOfControl() {
        this.SetTeamTag(1), this.Entity.IsInit ? this.rrC() : this.trC = !0
    }
    rrC() {
        this.cBe.StopAllSkills("RoleTeamComponent.OutOfControl"), this.Nce?.ClearMoveVectorCache(), this.Nce
            ?.SetActive(!1), this.Hte.ClearInput(), this.Gce?.StopMove(!0,
                "RoleTeamComponent.ExecuteOutOfControl"), this.Hte.RestoreDefaultController(), this.Gce
            ?.StopAllAddMove()
    }
    static OnSimulateChangeRole(e, t, i, s = void 0, o = void 0) {
        var h, a, e = e.Entity,
            t = t.Entity;
        t && e && (t.GetComponent(103)
            .SimulateGoBattle(), h = s && o, t.IsInit && (a = t.GetComponent(3), h ? a
                .SetActorLocationAndRotation(s.ToUeVector(), o.ToUeRotator(), "SwitchRoleNotify", !1) : (a
                    .SetActorTransform(e.GetComponent(3)
                        .ActorTransform, "SwitchRoleNotify", !1), e.GetComponent(221)
                    .HasAnyTag(SceneTeamDefine_1.needFixLocationTagList) && a.FixSwitchLocation("模拟端换人地面修正",
                        !0, !0)), a.SetInputFacing(a.ActorForwardProxy)), s = t.GetComponent(191)
            .MainAnimInstance, o = e.GetComponent(191)
            .MainAnimInstance, UE.KuroStaticLibrary.IsObjectClassByName(s, CharacterNameDefines_1
                .CharacterNameDefines.ABP_BASEROLE) && UE.KuroStaticLibrary.IsObjectClassByName(o,
                CharacterNameDefines_1.CharacterNameDefines.ABP_BASEROLE) && s.替换角色时同步动作数据(o), h || (a = t
                .GetComponent(75), s = e.GetComponent(75), a.CloneMoveSampleInfos(s)), i || e.GetComponent(
                103)
            .SimulateGoDown(!1))
    }
    SimulateGoBattle() {
        this.InterruptDisableWithEffect(), this.Entity.GetComponent(0)
            .SetVisible(!0), this.Entity.EnableByKey(1, !0)
    }
    SimulateGoDown(e) {
        e ? this.Drn ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48, "模拟端角色下场，正在播放特效等待隐藏") : (Log_1
            .Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 48, "模拟端角色下场，播放特效后再隐藏"), this.yrn && (this.DSa =
                this.Hte?.Actor?.CharRenderingComponent?.AddMaterialControllerData(this.yrn) ?? 0), this
            .Drn = TimerSystem_1.TimerSystem.Delay(() => {
                    this.Drn = void 0, this.Y6u()
                }, SceneTeamDefine_1.EFFECT_DELAY_QUIT, void 0, void 0, !0, ModelManager_1.ModelManager
                .CharacterModel.InverseSelfCenteredTimeDilation)) : this.Y6u()
    }
    Y6u() {
        this.Entity.GetComponent(0)
            ?.SetVisible(!1), this.Entity.DisableByKey(1, !0), EventSystem_1.EventSystem.EmitWithTarget(this
                .Entity, EventDefine_1.EEventName.OnOtherRoleGoDownFinish)
    }
    ClearMovePlatformAttach() {
        this.uwl.IsAttachToMoveSceneItem = !1, this.Gce.NeedRootMotionWhenAttached = !1, this.Gce
            .CharacterMovement.bKuroStopUpdateBasedMovement = !1, this.Hte?.Owner?.K2_DetachFromActor(1, 1, 1),
            this._pn?.ClearBasePlatform()
    }
};
RoleTeamComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(103)], RoleTeamComponent), exports
    .RoleTeamComponent = RoleTeamComponent;
//# sourceMappingURL=RoleTeamComponent.js.map
