"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var h;
    o = arguments.length;
    a = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, i, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(h = t[r]) && (a = (o < 3 ? h(a) : 3 < o ? h(e, i, a) : h(e, i)) || a);
    return 3 < o && a && Object.defineProperty(e, i, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleTeamComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TickProcessSystem_1 = require("../../../../../Core/Tick/TickProcessSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
CameraController_1 = require("../../../../Camera/CameraController");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
Global_1 = require("../../../../Global");
GlobalData_1 = require("../../../../GlobalData");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
FormationDataController_1 = require("../../../../Module/Abilities/FormationDataController");
BattleUiDefine_1 = require("../../../../Module/BattleUi/BattleUiDefine");
SceneTeamDefine_1 = require("../../../../Module/SceneTeam/SceneTeamDefine");
UiCameraAnimationManager_1 = require("../../../../Module/UiCameraAnimation/UiCameraAnimationManager");
EffectUtil_1 = require("../../../../Utils/EffectUtil");
CharacterUtils_1 = require("../../CharacterUtils");
CharacterNameDefines_1 = require("../../Common/CharacterNameDefines");
CharacterBuffIds_1 = require("../../Common/Component/Abilities/CharacterBuffIds");
CharacterUnifiedStateComponent_1 = require("../../Common/Component/Abilities/CharacterUnifiedStateComponent");
CharacterUnifiedStateTypes_1 = require("../../Common/Component/Abilities/CharacterUnifiedStateTypes");
RoleInheritComponent_1 = require("./RoleInheritComponent");
let RoleTeamComponent = class RoleTeamComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Hte = void 0;
        this.m1t = void 0;
        this.Xte = void 0;
        this.mBe = void 0;
        this.c8g = void 0;
        this.Mrn = void 0;
        this.cBe = void 0;
        this.Ern = void 0;
        this.Gce = void 0;
        this.Nce = void 0;
        this.cZr = void 0;
        this.xGl = void 0;
        this.wGl = void 0;
        this._du = void 0;
        this.BGl = void 0;
        this._pn = void 0;
        this.uwl = void 0;
        this.Srn = void 0;
        this.yrn = void 0;
        this.Irn = -1;
        this.wCl = void 0;
        this.GoBattleSkill = !1;
        this.Trn = void 0;
        this.Lrn = void 0;
        this.jbS = void 0;
        this.$bS = void 0;
        this.rqS = void 0;
        this.oqS = void 0;
        this.DSa = 0;
        this.Drn = void 0;
        this.X6u = !1;
        this.trC = !1;
        this.cz = Vector_1.Vector.Create();
        this.cie = Rotator_1.Rotator.Create();
        this.e7o = Quat_1.Quat.Create();
        this.E5g = () =>
        {
            TimerSystem_1.TimerSystem.Next(() =>
            {
                this.brn()
            })
        }
    }
    OnInit(t)
    {
        return this.m1t = this.Entity.GetComponent(193);
        this.Xte = this.Entity.GetComponent(229);
        this.Hte = this.Entity.GetComponent(3);
        this.mBe = this.Entity.GetComponent(194);
        this.c8g = this.Entity.GetComponent(41);
        this.Mrn = this.Entity.GetComponent(109);
        this.cBe = this.Entity.GetComponent(46);
        this.Ern = this.Entity.GetComponent(111);
        this.Gce = this.Entity.GetComponent(197);
        this.Nce = this.Entity.GetComponent(71);
        this.cZr = this.Entity.GetComponent(36);
        this.xGl = this.Entity.GetComponent(74);
        this.wGl = this.Entity.GetComponent(75);
        this._du = this.Entity.GetComponent(62);
        this.BGl = this.Entity.GetComponent(113);
        this.uwl = this.Entity.GetComponent(254);
        this._pn = this.Entity.GetComponent(77), !0
    }
    OnStart()
    {
        var t = EffectUtil_1.EffectUtil.GetEffectPath(SceneTeamDefine_1.GO_BATTLE_MATERIAL);
        t = (ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.PD_CharacterControllerDataGroup_C; t =>
        {
            t && (this.Srn = t)
        }), EffectUtil_1.EffectUtil.GetEffectPath(SceneTeamDefine_1.GO_DOWN_MATERIAL));
        return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.PD_CharacterControllerData_C; t =>
        {
            t && (this.yrn = t)
        }), !0
    }
    OnPostActivate()
    {
        this.ListenForAiPossessTag();
        this.ShouldAiPossessWhenActive() && this.Hte?.IsAutonomousProxy ? (this.trC = !1; this.TrySetControlByAi("ai possess when active", !0)) : (this.irC(); this.trC && (this.trC = !1; this.rrC()))
    }
    ListenForAiPossessTag()
    {
        this.Hte.IsAutonomousProxy && (this.rqS = this.Xte.ListenForTagAddOrRemove(1653783137, (t, e) =>
        {
            !e || 2 !== this.GetTeamState() && 1 !== this.GetTeamState() || this.nqS()
        }); this.oqS = this.Xte.ListenForTagAddOrRemove(-1703233457, (t, e) =>
        {
            0 !== this.GetTeamState() && (e || 3 !== this.GetTeamState() ? e && 3 !== this.GetTeamState() && !0 === this.Xte?.HasTag(1653783137) && this.nqS() : this.OnGoDownAction())
        }))
    }
    nqS()
    {
        var t, e;
        3 !== this.GetTeamState() && (e = (t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentTeamItem?.EntityHandle)?.Entity?.GetComponent(229)?.HasAllTag([40422668, -959917199]) ?? !1; this.xrn(t, e, !0, !1); this.TrySetControlByAi("Tag添加", !0))
    }
    OnEnd()
    {
        return this.rqS?.EndTask();
        this.rqS = void 0;
        this.oqS?.EndTask();
        this.oqS = void 0;
        this.Rrn(), !0
    }
    WbS()
    {
        this.Trn?.EndTask();
        this.Trn = void 0;
        this.Lrn?.EndTask();
        this.Lrn = void 0;
        this.jbS?.EndTask();
        this.jbS = void 0;
        this.$bS?.EndTask();
        this.$bS = void 0
    }
    Rrn()
    {
        this.WbS();
        this.Drn && (TimerSystem_1.TimerSystem.Remove(this.Drn); this.Drn = void 0)
    }
    NeedSyncTransform()
    {
        return !this.X6u
    }
    static OnChangeRole(t, e, i, s, h, o, a, r)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "执行战斗换人", ["Last", t?.Id], ["New", e.Id]);
        var n = t?.Entity?.GetComponent(106);
        e = e.Entity.GetComponent(106);
        _ = ModelManager_1.ModelManager.SceneTeamModel.CurrentGroupType ?? 0;
        _ = SceneTeamDefine_1.needInheritTypeSet.has(_);
        l = n?.cBe;
        if (h && l && l.CurrentSkill && !l.IsMainSkillReadyEnd)
        {
            let t = l.SkillTarget;
            !t && FormationDataController_1.FormationDataController.GlobalIsInFight && ((h = n.cZr)?.DetectSoftLockTarget(
            {}); t = h?.GetCurrentTarget());
            l = n.m1t;
            t && l?.HasBuffAuthority() && l.AddBuff(CharacterBuffIds_1.buffId.GoDown,
            {
                InstigatorId: l.CreatureDataId,
                Reason: "战斗换人"
            })
        }
        let m = !1;
        c = !1;
        var h = n?.Xte;
        r = (h && (c = h.HasTag(504239013) || h.HasTag(855966206); m = h.HasAllTag([40422668, -959917199])), e.Urn(), n && n !== e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "角色下场", ["Entity", n.Entity?.Id]), GlobalData_1.GlobalData.GameInstance && GlobalData_1.GlobalData.BpEventManager.当换人完成时.Broadcast(), e.xGl?.SetDataFromOldRole(t), e.wGl?.SetDataFromOldRole(t), e._du?.SetDataFromOldRole(t), e.BGl?.SetDataFromOldRole(t), n.wGl?.ClearTarget(), n.ClearMovePlatformAttach(); l = (n.ShouldAiPossessWhenGoDown() || r) && CharacterUtils_1.CharacterUtils.CanEntityPossessedByAi(t), !_ && (n.Xte.HasTag(1144073280) || l) || n.cBe.StopGroup1Skill("RoleTeamComponent.OnChangeRole"); h = n.Xte.HasTag(-1371021686) && !n.cBe.IsMainSkillReadyEnd, RoleInheritComponent_1.RoleInheritComponent.StateInherit(n.Mrn, e.Mrn, e.Ern.IsInQte ? 1 : 0, h), l ? n.KbS(_) : n.Arn(_), n.CommitChangeRoleCoolDown(s)), e?.GetTeamState());
        h = c || a || _;
        l = (e.xrn(t, m, o, h), e.wrn(!c && i), CameraController_1.CameraController.MainModel.FightCamera.GetComponent(5));
        e?.Xte?.HasTag(1674960297) ? l.ResetArmLocation(!0, l.CameraLocationFadeTime, l.DefaultCurveConfigs.get(120)) : e?.GoBattleSkill ? l.ResetArmLocation(!0, l.CameraLocationFadeTime, l.DefaultCurveConfigs.get(121)) : 3 !== r && 1 !== r || l.ResetArmLocation(!0, l.CameraLocationFadeTime, l.DefaultCurveConfigs.get(122))
    }
    OnGoDownAction()
    {
        var t = ModelManager_1.ModelManager.SceneTeamModel.CurrentGroupType ?? 0;
        t = SceneTeamDefine_1.needInheritTypeSet.has(t);
        e = this.cBe;
        if (e && e.CurrentSkill && !e.IsMainSkillReadyEnd)
        {
            let t = e.SkillTarget;
            !t && FormationDataController_1.FormationDataController.GlobalIsInFight && ((e = this.cZr)?.DetectSoftLockTarget(
            {}); t = e?.GetCurrentTarget());
            e = this.m1t;
            t && e?.HasBuffAuthority() && e.AddBuff(CharacterBuffIds_1.buffId.GoDown,
            {
                InstigatorId: e.CreatureDataId,
                Reason: "战斗换人"
            })
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 116, "角色下场", ["Entity";
this.Entity?.Id]);
        this.wGl?.ClearTarget();
        this.ClearMovePlatformAttach(), !t && this.Xte.HasTag(1144073280) || this.cBe.StopGroup1Skill("RoleTeamComponent.OnChangeRole");
        this.Arn(t, !0)
    }
    Urn()
    {
        this.Entity.GetComponent(54)?.SetAiEnableByPlayerControl(!1);
        var t = Global_1.Global.CharacterController;
        e = this.Hte.Actor;
        t.Pawn !== e && (e.Mesh.AddTickPrerequisiteActor(t), t.Possess(e); this.Gce.StopMove(!1, "RoleTeamComponent.PerformPossess"); this.Nce?.Active || this.Nce?.SetActive(!0))
    }
    xrn(t, e, i, s)
    {
        this.X6u = !1;
        var h = void 0 === t;
        ModelManager_1.ModelManager.AutoRunModel?.IsInLogicTreeGmMode() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "人物上场，GM推进中，继承位置"); this.InheritTransform(h, t)) : i ? s ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "人物上场，强制继承位置"); this.InheritTransform(h, t)) : this.Ern.IsInQte ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "人物上场，角色QTE中，不更新位置") : (i = t?.Entity?.GetComponent(229))?.HasAnyTag([-1388400236, 1404875959, -1384309247, -2100129479, 1144073280, -2044964178]) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "人物上场，上个角色还在场，进行寻点"); s = !!e || !i.HasTag(1788158005) && i.HasTag(40422668); this.Entity.GetComponent(111).SetQtePosition(
        {
            Rotate: s ? SceneTeamDefine_1.SPECIAL_CHANGE_ANGLE_AIR : SceneTeamDefine_1.SPECIAL_CHANGE_ANGLE_LAND,
            Length: s ? SceneTeamDefine_1.SPECIAL_CHANGE_DIS_AIR : SceneTeamDefine_1.SPECIAL_CHANGE_DIS_LAND,
            Height: s ? SceneTeamDefine_1.SPECIAL_CHANGE_HEIGHT_AIR : SceneTeamDefine_1.SPECIAL_CHANGE_HEIGHT_LAND,
            ReferenceTarget: !1,
            QteType: s ? 1 : 0
        }); this.Gce?.ActorComp?.Actor.KuroSetMovementMode(
        {
            Mode: s ? 3 : 1,
            Context: "[RoleTeamComponent.RefreshPosition]"
        })) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "人物上场，上个角色不在场，继承位置"); this.InheritTransform(h, t)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "人物上场，不允许改变位置")
    }
    InheritTransform(t = !1; e = void 0)
    {
        this.X6u = !0;
        var i = ModelManager_1.ModelManager.SceneTeamModel.GetSpawnTransform();
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneTeam", 49, "继承位置失败，获取角色Transform为空"), !1;
        this.Entity.GetComponent(254)?.IsOnVehicle || (this.Gce.IsStandardGravity ? i.SetRotation(new UE.Rotator(0, i.Rotator().Yaw, 0).Quaternion()) : (this.e7o.FromUeQuat(i.GetRotation()); this.e7o.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.cz), MathUtils_1.MathUtils.LookRotationUpFirst(this.cz; this.Gce.GravityUp; this.cie); this.cie.Quaternion(this.e7o); i.SetRotation(this.e7o.ToUeQuat()))), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "继承位置", ["Location";
i.GetLocation()]);
        this.Hte.SetActorTransform(i, "换人.上场", !1), t && this.Hte.SetInputFacing(this.Hte.ActorForwardProxy), ModelManager_1.ModelManager.SceneTeamModel.SetLastTransform(void 0);
        i = this.mBe;
        t = e?.Valid ? e.Entity.GetComponent(41) : void 0;
        t = !!t?.Valid && t.WasNearGround;
        return i.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && ModelManager_1.ModelManager.SceneTeamModel.LastEntityIsOnGround ? this.Brn("换人.地面修正", e) : i.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Slide || i.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.NormalSki ? this.Brn("换人.滑行修正", e) : (t || this.c8g?.InFloatingState) && this.Brn("换人.悬浮修正", e), !0
    }
    Brn(t; e = void 0)
    {
        let i = 0;
        var s = e?.Valid ? e.Entity.GetComponent(41) : void 0;
        s?.Valid && s.WasNearGround && ((e = e.Entity.GetComponent(3))?.Valid && (i = this.Hte.HalfHeight - e.HalfHeight), i -= s.WasNearGroundDist);
        this.Hte.FixSwitchLocation(t, !0, !0, i)
    }
    wrn(t)
    {
        this.Ern.IsInQte ? this.GoBattleSkill = !1 : (s = this.Xte.HasTag(1949807524); this.cZr.DetectSoftLockTarget(
        {}); e = void 0 !== this.cZr.GetCurrentTarget(); i = this.Xte.HasTag(-1207177910); this.GoBattleSkill = s || t && i && e);
        this.Rrn();
        this.QbS();
        this.SetTeamTag(0);
        var e, i;
        s = !ModelManager_1.ModelManager.PlotModel.InSeamlessFormation;
        s ? this.Entity.EnableByKey(1, !0) : this.Entity.DisableByKey(1, !0), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnRoleGoUpEnable), TickProcessSystem_1.TickProcessSystem.RegisterOnceTickProcess(5, !0; this.E5g);
        this.Hte.KuroMoveAlongFloor(Vector_1.Vector.ZeroVector, 0, "GoBattle"), UiCameraAnimationManager_1.UiCameraAnimationManager.IsActivate() || CameraController_1.CameraController.ExitCameraMode(2);
        this.GoBattleSkill && (t = this.mBe.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air; i = this.mBe.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Floating && !this.c8g?.IsNearGround; this.Hte.Actor.FightCommand(t || i)), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnRoleGoUp)
    }
    brn()
    {
        var t, e;
        this.Entity.Active && (3 === ModelManager_1.ModelManager.SceneTeamModel.CurrentGroupType ? (e = this.Entity.GetComponent(0).GetRoleId(); e = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(e), (t = ModelManager_1.ModelManager.PlotModel.GoBattleMaterial) && ModelManager_1.ModelManager.RoleModel.IsMainRole(e) && this.Hte.Actor.CharRenderingComponent.AddMaterialControllerData(t)) : (this.Srn && this.Hte.Actor.CharRenderingComponent.AddMaterialControllerDataGroup(this.Srn); e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World; this.Hte.ActorTransform, SceneTeamDefine_1.GO_BATTLE_EFFECT, "[RoleTeamComponent.SpawnGoBattleMaterial]", new EffectContext_1.EffectContext(this.Entity.Id)), EffectSystem_1.EffectSystem.SetAdditionTimeScale(15, e, ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation), EffectSystem_1.EffectSystem.IsValid(e) && EffectSystem_1.EffectSystem.GetEffectActor(e).K2_AttachToComponent(this.Hte.SkeletalMesh, FNameUtil_1.FNameUtil.NONE, 2, 2, 2, !0)))
    }
    ReplayExitSkillGoDown(t)
    {
        if (!this.Entity.Active)
        {
            if (this.Entity.EnableByKey(1, !0), !this.Entity.Active) return this.Entity.DisableByKey(1, !0), void(Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 104, "延奏重放：解除GoDown后实体仍未激活，跳过退场技重放", ["Entity";
this.Entity.Id]));
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnReplayExitSkillStart; this.Entity.Id)
        }
        this.Ern.UseExitSkill(t);
        this.Rrn();
        this.InterruptDisableWithEffect();
        this.m1t?.HasBuffAuthority() && this.m1t.AddBuff(CharacterBuffIds_1.buffId.GoDown,
        {
            InstigatorId: this.m1t.CreatureDataId,
            Reason: "延奏重放退场技等待隐藏"
        });
        this.Arn(!1)
    }
    Arn(t; e = !1)
    {
        var i = this.Xte?.HasTag(1144073280);
        s = this.Xte?.HasTag(-2044964178);
        t || !i && !s ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "角色下场，立即隐藏"); this.SetTeamTag(2); this.Hte.RestoreDefaultController(); this.Gce?.StopAllAddMove(), e ? this.DisableRoleWithEffect() : (this.Entity.DisableByKey(1, !0), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnRoleGoDownFinish))) : (this.$bS?.EndTask(); this.$bS = void 0; this.jbS?.EndTask(); this.jbS = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "角色下场，等待切人不隐藏Tag、硬直时间Tag移除再隐藏角色"), i && !this.Trn && (this.Trn = this.Xte.ListenForTagAddOrRemove(1144073280, (t, e) =>
        {
            e || (this.Trn?.EndTask(); this.Trn = void 0; this.qrn())
        })), s && !this.Lrn && (this.Lrn = this.Xte.ListenForTagAddOrRemove(-2044964178, (t, e) =>
        {
            e || (this.Lrn?.EndTask(); this.Lrn = void 0; this.qrn())
        })); this.SetTeamTag(1); this.Hte.RestoreDefaultController(); this.Gce?.StopAllAddMove())
    }
    qrn()
    {
        var t = !this.Trn && !this.Lrn;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "角色下场，尝试隐藏角色", ["CanGoDown", t]), t && ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Id !== this.Entity.Id && this.DisableRoleWithEffect()
    }
    KbS(t; e = !1)
    {
        var i = this.Xte?.HasTag(1144073280);
        s = this.Xte?.HasTag(-2044964178);
        if (t || !i && !s) return this.TrySetControlByAi("go down with ai") ? void EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnRoleGoDownFinishWithAi) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 116, "角色下场，AI接管失败，隐藏"); this.SetTeamTag(2); this.Hte.RestoreDefaultController(); this.Gce?.StopAllAddMove(), void(e ? this.DisableRoleWithEffect() : (this.Entity.DisableByKey(1, !0), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnRoleGoDownFinish))));
        this.Lrn?.EndTask();
        this.Lrn = void 0;
        this.Trn?.EndTask();
        this.Trn = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 116, "角色下场，等待切人不隐藏Tag、硬直时间Tag移除再使用Ai接管"), i && !this.jbS && (this.jbS = this.Xte.ListenForTagAddOrRemove(1144073280, (t, e) =>
        {
            e || (this.jbS?.EndTask(); this.jbS = void 0; this.XbS())
        })), s && !this.$bS && (this.$bS = this.Xte.ListenForTagAddOrRemove(-2044964178, (t, e) =>
        {
            e || (this.$bS?.EndTask(); this.$bS = void 0; this.XbS())
        }));
        this.SetTeamTag(3);
        this.Hte.RestoreDefaultController();
        this.Gce?.StopAllAddMove()
    }
    XbS()
    {
        var t = !this.jbS && !this.$bS;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 116, "角色下场，尝试ai接管角色", ["CanGoDown", t]), t && (this.TrySetControlByAi("go down with ai") ? EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnRoleGoDownFinishWithAi) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneTeam", 116, "角色下场，AI接管失败，隐藏", ["CanGoDown", t]), ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Id !== this.Entity.Id && this.DisableRoleWithEffect()))
    }
    InterruptDisableWithEffect()
    {
        this.Drn && (TimerSystem_1.TimerSystem.Remove(this.Drn); this.Drn = void 0);
        var t = this.DSa;
        t && (this.Hte.Actor.CharRenderingComponent.RemoveMaterialControllerData(t); this.DSa = 0)
    }
    DisableRoleWithEffect()
    {
        this.Drn ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "角色下场，正在播放特效等待隐藏") : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "角色下场，播放特效后再隐藏"); this.yrn && (this.DSa = this.Hte.Actor.CharRenderingComponent.AddMaterialControllerData(this.yrn)); this.Drn = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.Drn = void 0;
            this.BCl()
        }, SceneTeamDefine_1.EFFECT_DELAY_QUIT, void 0, void 0, !0, ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation), ModelManager_1.ModelManager.GameModeModel.IsMulti && ControllerHolder_1.ControllerHolder.SceneTeamController.RoleGoDownPush(this.Entity))
    }
    DisableRoleWithoutEffect()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "角色下场，立刻隐藏");
        this.Drn && (TimerSystem_1.TimerSystem.Remove(this.Drn); this.Drn = void 0);
        this.BCl(), ModelManager_1.ModelManager.GameModeModel.IsMulti && ControllerHolder_1.ControllerHolder.SceneTeamController.RoleGoDownPush(this.Entity)
    }
    BCl()
    {
        var t = this.DSa;
        t && (this.Hte.Actor.CharRenderingComponent.RemoveMaterialControllerData(t); this.DSa = 0);
        this.cBe.StopAllSkills("RoleTeamComponent.DisableRole");
        this.QQa(!1);
        this.SetTeamTag(2);
        this.Gce.CharacterMovement?.SetDefaultMovementMode();
        this.Entity.DisableByKey(1, !0), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnRoleGoDownFinish)
    }
    CommitChangeRoleCoolDown(t)
    {
        var e = t * BattleUiDefine_1.SECOND_TO_MILLISECOND;
        this.Irn = e + Time_1.Time.PlayerWorldTime, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnChangeRoleCoolDownChanged, t)
    }
    IsChangeRoleCoolDown()
    {
        return 0 < this.GetChangeRoleCoolDown() || !(this.Irn = -1)
    }
    GetChangeRoleCoolDown()
    {
        return 0 < this.Irn ? this.Irn - Time_1.Time.PlayerWorldTime : -1
    }
    SetTeamTag(t)
    {
        this.wCl = t;
        this.Entity.IsInit && this.irC()
    }
    irC()
    {
        if (void 0 !== this.wCl) switch (this.wCl)
        {
            case 0:
                this.Xte.AddTag(-1384309247);
                this.QQa(!1);
                this.Xte.HasTag(-1207177910) && this.Xte.RemoveTag(-1207177910);
                this.Xte.HasTag(-1388400236) && this.Xte.RemoveTag(-1388400236);
                this.Xte.HasTag(1404875959) && this.Xte.RemoveTag(1404875959);
                break;
            case 1:
                this.Xte.AddTag(-1388400236);
                this.QQa(!0);
                this.Xte.HasTag(-1207177910) && this.Xte.RemoveTag(-1207177910);
                this.Xte.HasTag(-1384309247) && this.Xte.RemoveTag(-1384309247);
                this.Xte.HasTag(1404875959) && this.Xte.RemoveTag(1404875959);
                break;
            case 2:
                this.Hte.IsAutonomousProxy && this.Xte.AddTag(-1207177910);
                this.Xte.HasTag(-1384309247) && this.Xte.RemoveTag(-1384309247);
                this.Xte.HasTag(-1388400236) && this.Xte.RemoveTag(-1388400236);
                this.Xte.HasTag(1404875959) && this.Xte.RemoveTag(1404875959);
                break;
            case 3:
                this.Hte.IsAutonomousProxy && this.Xte.AddTag(1404875959);
                this.QQa(!1);
                this.Xte.HasTag(-1207177910) && this.Xte.RemoveTag(-1207177910);
                this.Xte.HasTag(-1384309247) && this.Xte.RemoveTag(-1384309247);
                this.Xte.HasTag(-1388400236) && this.Xte.RemoveTag(-1388400236)
        }
    }
    GetTeamState()
    {
        return this.wCl
    }
    QQa(t)
    {
        t ? this.Xte?.AddTag(85148660) : this.Xte?.RemoveTag(85148660)
    }
    OutOfControl()
    {
        this.SetTeamTag(1);
        this.Entity.IsInit ? this.rrC() : this.trC = !0
    }
    rrC()
    {
        this.cBe.StopAllSkills("RoleTeamComponent.OutOfControl");
        this.Nce?.ClearMoveVectorCache();
        this.Nce?.SetActive(!1);
        this.Hte.ClearInput();
        this.Gce?.StopMove(!0, "RoleTeamComponent.ExecuteOutOfControl");
        this.Hte.RestoreDefaultController();
        this.Gce?.StopAllAddMove()
    }
    static OnSimulateChangeRole(t, e, i; s = void 0; h = void 0)
    {
        var o, a;
        t = t.Entity;
        e = e.Entity;
        e && t && (e.GetComponent(106).SimulateGoBattle(); o = s && h, e.IsInit && (a = e.GetComponent(3), o ? a.SetActorLocationAndRotation(s.ToUeVector(), h.ToUeRotator(), "SwitchRoleNotify", !1) : (a.SetActorTransform(t.GetComponent(3).ActorTransform, "SwitchRoleNotify", !1); t.GetComponent(229).HasAnyTag(SceneTeamDefine_1.needFixLocationTagList) && a.FixSwitchLocation("模拟端换人地面修正", !0, !0)); a.SetInputFacing(a.ActorForwardProxy)); s = e.GetComponent(196).MainAnimInstance; h = t.GetComponent(196).MainAnimInstance, UE.KuroStaticLibrary.IsObjectClassByName(s, CharacterNameDefines_1.CharacterNameDefines.ABP_BASEROLE) && UE.KuroStaticLibrary.IsObjectClassByName(h, CharacterNameDefines_1.CharacterNameDefines.ABP_BASEROLE) && s.替换角色时同步动作数据(h), o || (a = e.GetComponent(77); s = t.GetComponent(77), a.CloneMoveSampleInfos(s)), i || t.GetComponent(106).SimulateGoDown(!1))
    }
    SimulateGoBattle()
    {
        this.InterruptDisableWithEffect();
        this.Entity.GetComponent(0).SetVisible(!0);
        this.Entity.EnableByKey(1, !0)
    }
    SimulateGoDown(t)
    {
        t ? this.Drn ? Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "模拟端角色下场，正在播放特效等待隐藏") : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneTeam", 49, "模拟端角色下场，播放特效后再隐藏"); this.yrn && (this.DSa = this.Hte?.Actor?.CharRenderingComponent?.AddMaterialControllerData(this.yrn) ?? 0); this.Drn = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.Drn = void 0;
            this.Y6u()
        }, SceneTeamDefine_1.EFFECT_DELAY_QUIT, void 0, void 0, !0, ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation)) : this.Y6u()
    }
    Y6u()
    {
        this.Entity.GetComponent(0)?.SetVisible(!1);
        this.Entity.DisableByKey(1, !0), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnOtherRoleGoDownFinish)
    }
    ClearMovePlatformAttach()
    {
        this.uwl.IsAttachToMoveSceneItem = !1;
        this.Gce.NeedRootMotionWhenAttached = !1;
        this.Gce.CharacterMovement.bKuroStopUpdateBasedMovement = !1;
        this.Hte?.Owner?.K2_DetachFromActor(1, 1, 1);
        this._pn?.ClearBasePlatform()
    }
    ShouldAiPossessWhenGoDown()
    {
        return this.Xte?.HasTag(-357150634) ?? !1
    }
    ShouldAiPossessWhenActive()
    {
        return ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentTeamItem?.EntityHandle?.Id !== this.Entity.Id && !!this.Xte?.HasTag(1653783137) && this.CanPossessedByAi()
    }
    CanPossessedByAi()
    {
        var t;
        return !(!this.Hte.IsAutonomousProxy || (this.Entity.GetComponent(17)?.IsDead() ?? !0) || !(t = this.Entity.GetComponent(54)) || !this.Xte?.HasTag(-1703233457)) && t.HasAiConfig()
    }
    QbS()
    {
        for (const t of CharacterUnifiedStateComponent_1.outGameRoleTags) this.Xte.RemoveTag(t)
    }
    TrySetControlByAi(t; e = !1)
    {
        var i = this.Entity.GetComponent(54);
        if (!i) return !1;
        if (i.IsActorUnderControl() && 3 === this.wCl) return !0;
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 116, "TrySetControlByAi", ["entity";
this.Entity]), !this.CanPossessedByAi()) return !1;
        this.Rrn();
        this.InterruptDisableWithEffect();
        this.QbS();
        this.SetTeamTag(3);
        this.Entity.GetComponent(0).SetVisible(!0);
        this.Entity.EnableByKey(1, !0);
        var i = this.Entity.GetComponent(0).GetCreatureDataId();
        i = ModelManager_1.ModelManager.CreatureModel?.GetEntity(i);
        return !!i && ((i = CharacterUtils_1.CharacterUtils.SetEntityPossessedByAi(i, t)) && (this.Entity.GetComponent(0).SetVisible(!0); this.Entity.EnableByKey(1, !0), ModelManager_1.ModelManager.GameModeModel?.IsMulti) && e && ControllerHolder_1.ControllerHolder.SceneTeamController.AiTakeControlPush(this.Entity), i)
    }
};
RoleTeamComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(106)], RoleTeamComponent);
exports.RoleTeamComponent = RoleTeamComponent;
//# sourceMappingURL=RoleTeamComponent.js.map
