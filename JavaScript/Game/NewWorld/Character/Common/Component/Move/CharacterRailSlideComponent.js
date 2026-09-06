"use strict";
var CharacterRailSlideComponent_1;
__decorate = this && this.__decorate || function (t, i, e, s)
{
    var h;
    a = arguments.length;
    r = a < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, e, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(h = t[o]) && (r = (a < 3 ? h(r) : 3 < a ? h(i, e, r) : h(i, e)) || r);
    return 3 < a && r && Object.defineProperty(i, e, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterRailSlideComponent = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../../../../Core/Actor/ActorSystem");
AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../Core/Common/Time");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
Net_1 = require("../../../../../../Core/Net/Net");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
SplineCurve_1 = require("../../../../../../Core/Utils/Curve/SplineCurve");
MathCommon_1 = require("../../../../../../Core/Utils/Math/MathCommon");
Quat_1 = require("../../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon");
IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
EffectSystem_1 = require("../../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../../GlobalData");
InputEnums_1 = require("../../../../../Input/InputEnums");
GameSplineUtils_1 = require("../../../../../LevelGamePlay/Common/GameSplineUtils");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
ColorUtils_1 = require("../../../../../Utils/ColorUtils");
GravityUtils_1 = require("../../../../../Utils/GravityUtils");
CharacterRailSlideController_1 = require("../../Controller/CharacterRailSlideController");
CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes");
CharacterRailSlideDefine_1 = require("./CharacterRailSlideDefine");
CustomMovementDefine_1 = require("./CustomMovementDefine");
keepRailSlideCue = [640018015, 640018016];
leaveRailSlideCue = [640018019, 640018020];
landRailSlideCue = [640018017, 640018018];
PROFILE_KEY = "RailSlide";
TEN_MS = 166;
MS_TO_SECOUND = .001;
SECOUND_TO_MS = 1e3;
MIN_EFFECTIVE_RADIUS = 1;
HEIGHT_LIMIT = 800;
CHECK_RAIL_INTERNAL_TIME = 100;
KATIXIYA_ROLE_ID = 1409;
MIN_ENTER_RAIL_DISTANCE = 100;
let CharacterRailSlideComponent = CharacterRailSlideComponent_1 = class CharacterRailSlideComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.zPp = Quat_1.Quat.Create();
        this.Hte = void 0;
        this.Lie = void 0;
        this.mBe = void 0;
        this.oRe = void 0;
        this.aeu = void 0;
        this.Tb1 = !1;
        this.jsu = !1;
        this.hYu = !1;
        this.bb1 = !1;
        this.Rb1 = !1;
        this.XFp = 0;
        this.YFp = 0;
        this.zFp = !1;
        this.Uj1 = void 0;
        this.Ab1 = void 0;
        this.Tpv = void 0;
        this.Pb1 = new Map;
        this.Shf = [];
        this.l5v = void 0;
        this.srS = void 0;
        this.wDe = 0;
        this.Wnr = Vector_1.Vector.Create();
        this.Lz = Vector_1.Vector.Create();
        this.Tz = Vector_1.Vector.Create();
        this.fHo = Vector_1.Vector.Create();
        this.pHo = Vector_1.Vector.Create();
        this.vHo = Vector_1.Vector.Create();
        this.Z_e = Transform_1.Transform.Create();
        this.az = Quat_1.Quat.Create();
        this.Gue = Rotator_1.Rotator.Create();
        this.EPn = Rotator_1.Rotator.Create();
        this.YMy = !1;
        this._5v = (t, i, e) =>
        {
            this.RestartRailSlide(t, i, e)
        };
        this.tUg = void 0;
        this.LPg = (t, i) =>
        {
            this.Ab1 && (t ? (t = this.wPg(); this.Bb1(t, "定点抛物线跳跃")) : (t = this._z1(i, !0); this.Bb1(t, "轨道自由抛物线跳跃")), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[RailSlide] 轨道自由/定点起跳", ["Id";
this.wDe], ["railId", i], ["JumpBlendTime";
this.Uj1.JumpBlendTime])
        };
        this.xb1 = 0;
        this.ffu = 0;
        this.w91 = 0;
        this.$dS = 0;
        this.s_M = !1;
        this.spu = new Map;
        this.ero = (t, i, e) =>
        {
            var s = this.Uj1?.InterruptSkillList.includes(i);
            t === this.Entity.Id && s ? this.SetExitSplineRailSlide("使用了技能" + i) : s || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 使用了技能，但不在打断列表中，不打断滑轨，如有需要请手动添加到BP_RailSlideConfig", ["Id";
this.wDe], ["SkillId", i])
        };
        this.OnTeleportStart = () =>
        {
            this.ForceExitSplineRailSlide("触发传送")
        };
        this.hJl = () =>
        {
            this.ForceExitSplineRailSlide("角色死亡")
        };
        this.DVr = (t, i) =>
        {
            this.Tb1 && !this.jsu && this.bb1 && t === CharacterUnifiedStateTypes_1.ECharPositionState.RailSlide && i !== CharacterUnifiedStateTypes_1.ECharPositionState.RailSlide && (GlobalData_1.GlobalData.IsPlayInEditor ? Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] PositionState离开RailSlide", ["PbDataId";
this.wDe], ["OldPositionState", t], ["NewPositionState", i]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 43, "[RailSlide] PositionState离开RailSlide", ["PbDataId";
this.wDe], ["OldPositionState", t], ["NewPositionState", i]); this.SetExitSplineRailSlide("PositionState离开RailSlide"))
        };
        this.lF1 = (t, i) =>
        {
            t.Id !== i?.Id && i?.Id === this.Entity.Id && this.ForceExitSplineRailSlide("换人前退出轨道滑行")
        };
        this.heu = !1;
        this.leu = 0
    }
    static get Dependencies()
    {
        return [3, 196, 193]
    }
    OnStart()
    {
        var t;
        return this.Hte = this.Entity.GetComponent(3);
        this.Lie = this.Entity.GetComponent(225);
        this.mBe = this.Entity.GetComponent(193);
        this.oRe = this.Entity.GetComponent(195);
        this.aeu = this.Entity.GetComponent(246);
        this.wDe = this.Hte?.CreatureData.GetPbDataId() ?? 0;
        this.heu = !1;
        this.wDe && this.Hte?.IsRoleAndCtrlByMe && (t = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(this.wDe); this.heu = t === KATIXIYA_ROLE_ID), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.RequestRestartRailSlide; this._5v);
        this.Hte?.CreatureData.IsRole() && ModelManager_1.ModelManager.CreatureModel.GetPlayerId() === this.Hte.CreatureData.GetPlayerId() && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBeforeChangeRole; this.lF1), !0
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.RequestRestartRailSlide; this._5v), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBeforeChangeRole; this.lF1);
        this.ForceExitSplineRailSlide("组件结束"), !0
    }
    OnTick(t)
    {
        0 !== t && this.Tb1 && (this.jsu || (t = Math.min(t * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation, TEN_MS); this.Hte?.IsRoleAndCtrlByMe && this.sRc(t); this.Db1(t); this.Wnr.DeepCopy(this.Hte.ActorLocationProxy)); this.jsu ? (Vector_1.Vector.VectorPlaneProject(this.Hte.ActorForwardProxy; this.Hte.ActorGravityDirectProxy; this.Lz); this.Hte?.SetInputDirect(this.Lz); this.Hte?.SetInputFacing(this.Lz); this.Ob1()) : this.Hte?.ClearInput(!0, !1))
    }
    IsRailSlideState()
    {
        return this.Tb1
    }
    IsRailSlideAirState()
    {
        return this.Rb1
    }
    GetRailSlideAirType()
    {
        return this.XFp
    }
    GetRailSlideAnimType()
    {
        return this.YFp
    }
    GetCurrentRailDistance()
    {
        return this.Ab1?.LastDistance ?? 0
    }
    GetCurrentRad()
    {
        return this.Uj1?.ControlData?.Rad ?? 0
    }
    GetCurrentSplineLength()
    {
        return this.Ab1?.Spline?.GetSplineLength() ?? 0
    }
    IsRailSlideLandAnim()
    {
        return this.zFp
    }
    StartRailSlide(t, i, e, s)
    {
        this.Tb1 ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 重复触发进入轨道滑行", ["PbDataId";
this.wDe]) : (this.YMy = !1; this.srS = s; this.JMy(t, i, e) ? (this.Lie.AddTag(-1697149502), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ForceReleaseInput, "CharacterRailSlideComponent.StartRailSlide"); this.Hte?.IsRoleAndCtrlByMe && this.Njy(); this.k1M(t)) : this.srS = void 0)
    }
    StartFollowerRailSlide(t, i, e, s)
    {
        let h = !1;
        if (this.Tb1)
        {
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 在轨道滑行中重新更新轨道滑行", ["Id";
this.wDe]), !e) return;
            this.ZMy();
            h = !0
        }
        this.YMy = !0;
        this.JMy(t, i, s) ? (this.Uj1?.ControlData && (this.Uj1.ControlData.IgnoreMaxAngle = !0); this.eEy(!0); this.Hte?.IsRoleAndCtrlByMe || this.Hte?.MoveComp?.MoveController.EnableAutoSync(), h || this.k1M(t)) : h && this.ForceExitSplineRailSlide("追随者重启轨道滑行失败")
    }
    JMy(t, i, e)
    {
        return this.Uj1 = this.Bj1(i), !(!this.Uj1 || !this.tEy(t, e) && (this.Uj1 = void 0, 1))
    }
    k1M(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[RailSlide] 完成进入轨道滑行", ["PbDataId";
this.wDe], ["RailId", t], ["IsFollower";
this.YMy])
    }
    tEy(t, i)
    {
        var e = this.lz1(t);
        if (!e) return !1;
        this.Bb1(e, "进入轨道滑行");
        this.Rpv(t);
        this.Tb1 || this.Hte?.Actor.KuroSetMovementMode(
        {
            Mode: 3,
            Context: "[CharacterRailSlideComponent.StartRailSlide] Reset MovementMode"
        });
        this.jsu = !1;
        this.hYu = !1;
        this.Tb1 = !0;
        this.xb1 = 0;
        this.w91 = 0;
        this.mCu();
        this.Entity.GetComponent(50)?.SetLockedRotation(!0);
        this.Wnr.DeepCopy(this.Hte.ActorLocationProxy);
        e = this.Entity?.GetComponent(44);
        e && 4 === this.Ab1?.Params?.RailType && e.StopAllSkills("开始轨道移动");
        this.Hte?.IsRoleAndCtrlByMe && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharUseSkill; this.ero), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart; this.OnTeleportStart)), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.hJl), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged; this.DVr);
        for (const s of this.Uj1.TagList) this.Lie?.AddTag(s);
        return this.qb1(), i && this.Shf.push(i), !0
    }
    RestartRailSlide(t, i; e = "重启轨道滑行")
    {
        this.Tb1 ? (this.l5v = {
            RailId: t,
            DaPath: i
        }; this.jsu ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 107, "[RailSlide] 等待退出后重启轨道滑行", ["PbDataId";
this.wDe], ["Context", e]) : this.SetExitSplineRailSlide(e)) : this.StartRailSlide(t, i)
    }
    eEy(t)
    {
        var i = this.Entity?.GetComponent(116);
        if (i)
            if (t) switch (this.YFp)
            {
                case 1:
                    i.SyncLinkGameplayAnimBlueprint(4);
                    break;
                case 2:
                    i.SyncLinkGameplayAnimBlueprint(5)
            }
        else i.SyncLinkGameplayAnimBlueprint(0)
    }
    x1M()
    {
        var t = this.Hte?.MoveComp?.CharacterMovement;
        return this.mBe?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.RailSlide || 6 === t?.MovementMode && t.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RAIL_SLIDE
    }
    B1M()
    {
        return this.Tb1 || this.x1M()
    }
    SetExitSplineRailSlide(t; i = !0)
    {
        this.B1M() ? (this.jsu || this.G1M(t); this.jsu = !0; this.hYu = i) : (this.jsu = !1; this.hYu = !1)
    }
    ForceExitSplineRailSlide(t; i = !0)
    {
        this.l5v = void 0;
        this.B1M() ? (this.jsu || this.G1M(t); this.jsu = !0; this.hYu = i; this.Tb1 ? this.Ob1() : (this.rEy(), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 43, "[RailSlide] 未启动组件的RailSlide状态清理完成", ["PbDataId";
this.wDe], ["Context", t], ["PositionState";
this.mBe?.PositionState], ["MovementMode";
this.Hte?.MoveComp?.CharacterMovement?.MovementMode], ["CustomMode";
this.Hte?.MoveComp?.CharacterMovement?.CustomMovementMode]); this.jsu = !1; this.hYu = !1)) : (this.jsu = !1; this.hYu = !1)
    }
    G1M(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[RailSlide] 请求退出轨道滑行", ["PbDataId";
this.wDe], ["Context", t])
    }
    O1M()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[RailSlide] 完成退出轨道滑行", ["PbDataId";
this.wDe], ["PositionState";
this.mBe?.PositionState], ["MovementMode";
this.Hte?.MoveComp?.CharacterMovement?.MovementMode], ["CustomMode";
this.Hte?.MoveComp?.CharacterMovement?.CustomMovementMode])
    }
    Njy()
    {
        var t = Protocol_1.Aki.Protocol.Lm_.create();
        t.H8a = Protocol_1.Aki.Protocol.PR_.Proto_None;
        t.j8a = Protocol_1.Aki.Protocol.PR_.Proto_RailSlide, Net_1.Net.Call(19509, t; t =>
        {
            t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 43, "[RailSlide] 请求切换滑轨模式失败", ["PbDataId";
this.wDe]); this.SetExitSplineRailSlide("EnterRailSlideModeRequest failed"))
        })
    }
    Vjy()
    {
        var t = Protocol_1.Aki.Protocol.Lm_.create();
        t.H8a = Protocol_1.Aki.Protocol.PR_.Proto_RailSlide;
        t.j8a = Protocol_1.Aki.Protocol.PR_.Proto_None, Net_1.Net.Call(19509, t, () =>
        {})
    }
    Ob1()
    {
        if (this.Tb1)
        {
            this.Hte?.IsRoleAndCtrlByMe || this.Hte?.MoveComp?.MoveController.DisableAutoSync();
            this.YMy ? (this.eEy(!1), CharacterRailSlideController_1.CharacterRailSlideController.RemoveActiveFollower(this.wDe)) : (CharacterRailSlideController_1.CharacterRailSlideController.RemoveEntityRail(this.Entity.Id); this.Hte?.IsRoleAndCtrlByMe && this.Vjy());
            this.iEy();
            this.arS();
            this.Tb1 = !1;
            this.xb1 = 0;
            this.mCu();
            this.Entity?.GetComponent(50)?.SetLockedRotation(!1);
            this.rEy();
            this.Sgn();
            this.Hte?.IsRoleAndCtrlByMe && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharUseSkill; this.ero), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart; this.OnTeleportStart)), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.hJl), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged; this.DVr);
            this.iUg();
            var t = this.Shf;
            i = this.hYu;
            e = this.l5v;
            this.Shf = [];
            this.l5v = void 0;
            this.jsu = !1;
            this.hYu = !1;
            this.O1M();
            for (const s of t) s?.(i);
            e && !this.Tb1 && this.StartRailSlide(e.RailId, e.DaPath)
        }
    }
    iEy()
    {
        if (this.wpv("[RailSlide] ReleaseCurrentRail", !0); this._eu(!0); this.Uj1?.TagList)
            for (const t of this.Uj1.TagList) this.Lie?.RemoveTag(t);
        this.Uj1 = void 0;
        this.Ab1 = void 0;
        this.bb1 = !1
    }
    ZMy()
    {
        if (this.Tb1)
        {
            this.YMy ? CharacterRailSlideController_1.CharacterRailSlideController.RemoveActiveFollower(this.wDe) : CharacterRailSlideController_1.CharacterRailSlideController.RemoveEntityRail(this.Entity.Id);
            this.iEy();
            this.arS();
            this.Hte?.IsRoleAndCtrlByMe && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharUseSkill; this.ero), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart; this.OnTeleportStart)), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.hJl), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged; this.DVr);
            this.l5v = void 0;
            var t = this.Shf;
            this.Shf = [];
            for (const i of t) i?.(!0)
        }
    }
    rEy()
    {
        var t, i, e;
        s = this.Hte;
        s && this.x1M() && (t = this.mBe; e = (i = !!this.IJr()) ? CharacterUnifiedStateTypes_1.ECharPositionState.Ground : CharacterUnifiedStateTypes_1.ECharPositionState.Air, s.Actor.KuroSetMovementMode(
        {
            Mode: i ? 1 : 3,
            Context: i ? "[CharacterRailSlideComponent.ExitSplineRailSlide] Walking" : "[CharacterRailSlideComponent.ExitSplineRailSlide] Falling"
        }), !this.Tb1) && s.IsMoveAutonomousProxy && void 0 !== t && t.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.RailSlide && t.SetPositionState(e)
    }
    iUg()
    {
        this.Lie?.RemoveTag(-1697149502);
        this.Lie?.RemoveTag(-1254507003);
        this.Lie?.RemoveTag(-814414577);
        this.Lie?.RemoveTag(-148867349);
        this.w4p(!1)
    }
    Sgn()
    {
        var t, i;
        this.Hte?.MoveComp && (t = this.Hte?.MoveComp.GravityUp; this.Lz.DeepCopy(this.Hte.ActorForwardProxy); i = this.Hte.ActorRightProxy, Vector_1.Vector.VectorPlaneProject(this.Lz, t; this.Tz); this.Tz.IsNearlyZero() && i.CrossProduct(t; this.Tz), MathUtils_1.MathUtils.LookRotationForwardFirst(this.Tz, t; this.Gue); i = this.oRe?.GetMeshTransform(); this.Hte.SetActorRotation(this.Gue.ToUeRotator(), "ExitRailSlide.SetActorRotation", !1); this.oRe && i && this.oRe?.SetModelBuffer(i, 100); this.Hte.ClearInput())
    }
    qb1()
    {
        var t;
        this.bb1 || !this.Uj1?.LandBlendTime && 0 !== this.Ab1?.Params?.RailType && 4 !== this.Ab1?.Params?.RailType || (this.Lie.AddTag(-1254507003); this.Hte?.Actor.KuroSetMovementMode(
        {
            Mode: 6,
            CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RAIL_SLIDE,
            Context: "[CharacterRailSlideComponent.EnterSplineRailSlide]"
        }); this.bb1 = !0);
        this.Ab1 && (!this.Rb1 && this.Ab1.InAir ? (t = this.tUg ?? this.Ab1.GetDefaultTriggerKey(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 滑轨跳跃", ["Id";
this.wDe], ["Key", t]); this.Rb1 = !0; this.u_g(-814414577, !1, "滑轨跳跃"), "Jump" === t ? (this.XFp = 1; this.u_g(1442654313, !1, "滑轨跳跃.前向")) : "Right" === t ? (this.XFp = 2; this.u_g(-1810035083, !1, "滑轨跳跃.右侧")) : (this.XFp = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 左侧滑轨跳跃 [没有tag]", ["Id";
this.wDe]))) : this.Rb1 && !this.Ab1.InAir && (this.Rb1 = !1; this.tUg = void 0; this.u_g(-814414577, !0, "滑轨跳跃"); this.u_g(1442654313, !0, "滑轨跳跃.前向"); this.u_g(-1810035083, !0, "滑轨跳跃.右侧")))
    }
    lz1(t)
    {
        var i = this.Gb1(t);
        e = i?.RailSplineEntityId ?? t;
        if (0 === e) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 没有样条配置", ["Id";
this.wDe]);
        else
        {
            var s = this.Fb1(i?.RailSplineEntityId ?? t);
            if (s)
            {
                var h, a;
                s = s[0];
                r = Vector_1.Vector.Create();
                s = this.Nb1(s, r);
                if (s) return h = s[0];
                a = s[1];
                s = s[2];
                a = {
                    RailType: 1,
                    JumpType: 2,
                    ConnectionNextRail: t,
                    ConnectionStartDistance: a,
                    RotatorFixedDirection: r
                }, (r = new CharacterRailSlideDefine_1.RailData(this.Uj1, h, 0; h.GetSplineLength(), a)).SetRailInfo(i, s; this.Ab1), r;
                this.apu(e)
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] 没有样条配置", ["Id";
this.wDe], ["splineId", i?.RailSplineEntityId ?? t])
        }
    }
    _z1(t, i; e = !1)
    {
        var s = this.Gb1(t);
        if (s)
        {
            var h = this.Fb1(s.RailSplineEntityId);
            if (h)
            {
                e || this.Uj1.SetCurrentFreeJump(i);
                var i = h[0];
                h = MathUtils_1.MathUtils.Clamp(this.Ab1?.Speed ?? s.SlideSpeed ?? this.Uj1.InitSpeed; this.Uj1.MinLandSpeed; this.Uj1.MaxLandSpeed);
                a = Vector_1.Vector.Create();
                i = this.Vb1(i, h, a, e);
                if (i) return e = i[0];
                i = {
                    RailType: 2,
                    JumpType: 2,
                    ConnectionNextRail: t,
                    ConnectionStartDistance: i[1],
                    RotatorFixedDirection: a,
                    Length: (a = i[2]).Length,
                    AllTime: a.AllTime,
                    Height0: a.Height0,
                    ProjectileA: a.ProjectileA,
                    ProjectileB: a.ProjectileB,
                    JumpTime: 0,
                    LastRate: 0
                }, (a = new CharacterRailSlideDefine_1.RailData(this.Uj1, e, 0; e.GetSplineLength(), i)).SetRailInfo(s, h; this.Ab1), a
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] 没有样条配置", ["Id";
this.wDe], ["splineId", s.RailSplineEntityId])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] 没有轨道配置", ["Id";
this.wDe], ["railId", t])
    }
    wPg()
    {
        var t = this.Ab1?.RailInfo;
        if (t && this.Ab1?.FallbackLandingPoint)
        {
            this.Uj1.SetCurrentFreeJump(!0);
            var i, e, s;
            h = MathUtils_1.MathUtils.Clamp(this.Ab1?.Speed ?? t.SlideSpeed ?? this.Uj1.InitSpeed; this.Uj1.MinLandSpeed; this.Uj1.MaxLandSpeed);
            a = this.PPg(this.Ab1.FallbackLandingPoint);
            if (a) return i = a[0];
            e = a[1];
            a = a[2];
            s = Vector_1.Vector.Create();
            i.GetWorldLocationAtSplinePoint(0; this.Lz);
            i.GetWorldLocationAtSplinePoint(1; this.Tz);
            this.Tz.SubtractionEqual(this.Lz), Vector_1.Vector.VectorPlaneProject(this.Tz; this.Hte.ActorGravityDirectProxy, s);
            e = {
                RailType: 3,
                JumpType: 2,
                ConnectionNextRail: 0,
                ConnectionStartDistance: e,
                RotatorFixedDirection: s,
                Length: a.Length,
                AllTime: a.AllTime,
                Height0: a.Height0,
                ProjectileA: a.ProjectileA,
                ProjectileB: a.ProjectileB,
                JumpTime: 0,
                LastRate: 0
            }, (s = new CharacterRailSlideDefine_1.RailData(this.Uj1, i, 0; i.GetSplineLength(), e)).SetRailInfo(t, h; this.Ab1), s
        }
    }
    jb1(i, e)
    {
        var s = this.Gb1(i);
        if (0 === (s?.RailSplineEntityId ?? i)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 没有样条配置", ["Id";
this.wDe]);
        else
        {
            var h = this.Fb1(s?.RailSplineEntityId ?? i);
            if (h)
            {
                this.a_M(s?.RailSplineEntityId ?? 0);
                var a = MathUtils_1.MathUtils.Clamp(this.Ab1?.Speed ?? s?.SlideSpeed ?? this.Uj1.InitSpeed; this.Uj1.MinLandSpeed; this.Uj1.MaxLandSpeed);
                r = h[0];
                o = new SplineCurve_1.SplineCurve;
                o.Init(r.SplineCurves.Position, r.SplineCurves.ReparamTable.Points, r.SplineCurves.Rotation, r.SplineCurves.Scale), h[1] && o.SetSplineTransform(h[1], !1);
                let t = void 0;
                t = s ? this.Uj1?.IsControlState ?
                {
                    RailType: 0,
                    JumpType: this.YMy ? 5 : 4,
                    DefaultNextRailId: 0,
                    DefaultTriggerKey: "Left",
                    RailId: i
                } :
                {
                    RailType: 0,
                    JumpType: 3,
                    DefaultNextRailId: 0,
                    DefaultTriggerKey: "Left",
                    RailId: i
                } :
                {
                    RailType: 4,
                    JumpType: 1
                };
                r = new CharacterRailSlideDefine_1.RailData(this.Uj1, o, e; o.GetSplineLength(), t);
                return r.SetRailInfo(s, a; this.Ab1);
                r.AllowInputChangeRail = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 进入样条轨道", ["Id";
this.wDe], ["railId", i], ["Speed", a], ["startDist", e]);
                this.apu(s?.RailSplineEntityId ?? i), r
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] 没有样条配置", ["Id";
this.wDe], ["splineId", s?.RailSplineEntityId ?? i])
        }
    }
    OnJump()
    {
        if (4 === this.Ab1?.Params?.RailType) this.SetExitSplineRailSlide("跳跃输入退出轨道滑行");
        this.Shf.push(() =>
        {
            this.Entity.GetComponent(196).TrySetGlide()
        });
        else if (0 === this.Ab1?.Params?.RailType && this.Ab1.RailInfo?.SlidePerformConfig?.IsAllowJump && !(Time_1.Time.Now - (this.Ab1?.ChangeJumpTime ?? 0) < (this.Uj1?.JumpBlendTime ?? 0)))
        {
            var i = this.Ab1.Params.RailId;
            let t = this.APg(i);
            (t = !t && this.Pb1.has("Jump") ? this.APg(this.Pb1.get("Jump")[0]) : t) && (this.tUg = "Jump")
        }
    }
    APg(t)
    {
        if (!this.Ab1) return !1;
        if ((this.Ab1.Spline?.GetSplineLength() ?? 0) <= 0 || !t) return !1;
        let i = !1;
        e = !1;
        return this.DPg() ? (e = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 准备定点起跳", ["Id";
this.wDe])) : this.zDu(t) && (i = !0) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 准备同轨道起跳", ["Id";
this.wDe]), !(!i && !e || (this.Ab1.SetChangeJumpState(); this.mCu(); this.xb1 = this.Uj1.JumpBlendTime; this.Uj1.JumpBlendTime > TimerSystem_1.MIN_TIME ? TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.LPg(e, t)
        }; this.Uj1.JumpBlendTime) : this.LPg(e, t), 0))
    }
    DPg()
    {
        return !!("SlopeSlide" === this.Ab1?.RailInfo?.SlidePerformConfig?.Type && this.Ab1?.RailInfo?.SlidePerformConfig.TriggerLandingDistance && this.Ab1.EndDistance - this.Ab1.LastDistance < this.Ab1.RailInfo?.SlidePerformConfig.TriggerLandingDistance)
    }
    zDu(t)
    {
        var i, e;
        return !(0 !== this.Ab1?.Params?.RailType || !this.Ab1?.RailInfo?.SlidePerformConfig?.IsAllowJump || (i = this.Ab1.Spline?.GetSplineLength() ?? 0) <= 0 || !t || !(t = this._z1(t, !0, !0)) || !t.Params || 2 !== t.Params.RailType && 3 !== t.Params.RailType || (e = t.Params.ConnectionStartDistance; t = MIN_ENTER_RAIL_DISTANCE + this.Uj1.LandBlendTime * t.Speed * MS_TO_SECOUND, i <= e) || i - e < t)
    }
    Bb1(t, i)
    {
        0 === t?.Params?.RailType ? (this.ueu(); this._eu(); this.YMy || CharacterRailSlideController_1.CharacterRailSlideController.SetEntityRail(this.Entity.Id, t.Params.RailId)) : 0 === this.Ab1?.Params?.RailType && (this.ceu(); this._eu(!0));
        this.Ab1 = t;
        this.s_M = !1;
        this.mCu(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] " + i, ["Id";
this.wDe])
    }
    Hb1(t)
    {
        if (t && t.CheckEnd() && !(Time_1.Time.Now - (this.Ab1?.ChangeJumpTime ?? 0) < (this.Uj1?.JumpBlendTime ?? 0)))
        {
            if (2 === t.Params?.RailType || 3 === t.Params?.RailType || 1 === t.Params?.RailType)
            {
                var i = t.Params;
                if (this.Bb1(this.jb1(i.ConnectionNextRail, i.ConnectionStartDistance), "无缝进入样条"); this.Ab1) return
            }
            0 === t.Params?.RailType && t.Params.DefaultNextRailId && (this.Bb1(this._z1(t.Params.DefaultNextRailId, !1), "切换轨道"); this.Ab1) || this.Ab1?.FallbackLandingPoint && (this.Bb1(this.wPg(), "切换跳跃轨道"); this.Ab1) || (this.Ab1 = void 0)
        }
    }
    sRc(t)
    {
        if (0 < this.xb1) this.xb1 -= t;
        else if (this.Ab1?.AllowInputChangeRail && !this.Ab1?.InChangeJumpState && 0 === this.Ab1?.Params?.RailType)
        {
            t = this.Ab1.Params;
            if (Time_1.Time.Now - this.ffu > CHECK_RAIL_INTERNAL_TIME)
            {
                if (this.ffu = Time_1.Time.Now; this.Ab1?.RailInfo?.ExchangeRailConfigs)
                    for (const s of this.Ab1.RailInfo.ExchangeRailConfigs) this.zou(s);
                var i = this.DPg() || this.zDu(t.RailId);
                this.u_g(11899082, !i, "滑轨.能够前跳")
            }
            var e;
            i = (ModelManager_1.ModelManager.InputModel?.GetAxisValues())?.get(InputEnums_1.EInputAxis.MoveRight);
            i && 0 !== i && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 43, "[RailSlide] CheckInput", ["Id";
this.wDe], ["right", i]); this.Pb1.has(i = 0 < i ? "Right" : "Left")) && ((e = this.Ab1.LastDistance + this.Uj1.JumpBlendTime * this.Ab1.Speed * MS_TO_SECOUND) < this.Ab1.Spline.GetSplineLength() && (this.Ab1.EndDistance = e); t.DefaultNextRailId = this.Pb1.get(i)[0]; t.DefaultTriggerKey = i; this.tUg = i)
        }
    }
    zou(t)
    {
        if (0 !== t.NextRails.length)
        {
            let i = 0;
            i = t.MaxExchangeDistance ? t.MaxExchangeDistance * t.MaxExchangeDistance : this.Uj1.ChangeRailDistance * this.Uj1.ChangeRailDistance;
            var e = t.MaxExchangeHigh ?? this.Uj1.ChangeRailHeight;
            for (const d of t.NextRails)
            {
                var s = d.TargetRailEntityId;
                h = this.Pb1.get(d.TriggerKey);
                a = void 0 !== h && h[0] === s;
                r = this.Gb1(s);
                if (r && (a || void 0 === h))
                {
                    h = this.Fb1(r.RailSplineEntityId)?.[0];
                    if (h)
                    {
                        this.Tz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Tz, -this.Hte.ScaledHalfHeight);
                        var o = h.D_FindInputKeyClosestToWorldLocationInGravity(this.Hte.ActorLocation; this.Hte.ActorGravityDirectProxy.ToUeVectorOld(), HEIGHT_LIMIT);
                        l = (this.Lz.FromUeVector(h.D_GetLocationAtSplineInputKey(o, 1)), GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.Lz; this.Tz));
                        n = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.Tz) - GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.Lz);
                        _ = l < i && Math.abs(n) < e || this.DPg();
                        let t = _;
                        !_ || (this.fHo.FromUeVector(h.D_GetDirectionAtSplineInputKey(o, 1)); o = h.GetDistanceAlongSplineAtSplineInputKey(o); o = CharacterRailSlideController_1.CharacterRailSlideController.CalcJumpOffsetWithCorrection(o; this.Ab1.Speed; this.Uj1; this.Tz; this.Lz; this.fHo, !0; h.GetSplineLength()); t = this.Jou(o[0], o[1], h)) || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 轨道切入点在身后", ["Id";
this.wDe], ["NextRailId", s], ["SplineId", r.RailSplineEntityId]), !a && _ && t && (this.fCu(s, d.TriggerKey, !1, r.RailSplineEntityId), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[RailSlide] 进入切换轨道范围内", ["Id";
this.wDe], ["NextRailId", s], ["SplineId", r.RailSplineEntityId], ["在范围内", _], ["目标点在前方", t], ["DistSquared", l], ["height", n], ["ExchangeDistanceSquared", i], ["ExchangeHeight", e]), !a || _ && t || (this.fCu(s, d.TriggerKey, !0, r.RailSplineEntityId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 离开切换轨道范围", ["Id";
this.wDe], ["NextRailId", s], ["SplineId", r.RailSplineEntityId], ["在范围内", _], ["目标点在前方", t], ["DistSquared", l], ["height", n], ["ExchangeDistanceSquared", i], ["ExchangeHeight", e]))
                    }
                }
            }
        }
    }
    mCu()
    {
        for (const t of this.Pb1) this.UPg(t[0], !0);
        this.apu(t[1][1]);
        this.UPg("Jump", !0);
        this.Pb1.clear()
    }
    fCu(t, i, e, s)
    {
        e ? (this.apu(s); this.Pb1.delete(i); this.UPg(i, !0)) : (this.Pb1.set(i, [t, s]); this.UPg(i, !1))
    }
    UPg(t, i)
    {
        switch (t)
        {
            case "Left":
                this.u_g(1819726244, i, "Trigger 滑轨.能够左跳");
                break;
            case "Right":
                this.u_g(-1158672660, i, "Trigger 滑轨.能够右跳");
                break;
            case "Jump":
                this.u_g(11899082, i, "Trigger 滑轨.能够前跳")
        }
    }
    Jou(t, i, e)
    {
        var s = e.GetSplineLength();
        if (s < t + i) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 切换轨道目标点离终点小于一个起跳距离", ["Id";
this.wDe], ["speed";
this.Ab1.Speed], ["offsetDist", t], ["splineLength", s]), !1;
        this.Tz.FromUeVector(e.D_GetLocationAtDistanceAlongSpline(t, 1));
        this.fHo.FromUeVector(e.D_GetDirectionAtDistanceAlongSpline(t, 1));
        s = Math.min(this.Ab1.Spline.GetSplineLength(), i + this.Ab1.LastDistance);
        return this.Ab1.Spline.GetLocationAtDistanceAlongSpline(s, 1; this.pHo), CharacterRailSlideController_1.CharacterRailSlideController.DebugDrawSphere(this.Uj1.DebugDraw; this.pHo, ColorUtils_1.ColorUtils.LinearYellow), CharacterRailSlideController_1.CharacterRailSlideController.DebugDrawSphere(this.Uj1.DebugDraw; this.Tz, ColorUtils_1.ColorUtils.LinearCyan);
        this.Tz.SubtractionEqual(this.pHo), 0 < this.Tz.DotProduct(this.fHo)
    }
    Nb1(t, i)
    {
        this.Lz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Lz, -this.Hte.ScaledHalfHeight);
        var e = new SplineCurve_1.InterpCurvePointVector(5);
        s = (e.InVal = 0, e.OutVal.DeepCopy(this.Lz), t.D_FindInputKeyClosestToWorldLocationInGravity(this.Lz.ToUeVector(); this.Hte.ActorGravityDirectProxy.ToUeVectorOld(), HEIGHT_LIMIT)), [h, a, r] = (this.pHo.FromUeVector(t.D_GetLocationAtSplineInputKey(s, 1)); this.Tz.FromUeVector(t.D_GetDirectionAtSplineInputKey(s, 1)); this.Tz.Normalize(), CharacterRailSlideController_1.CharacterRailSlideController.DecomposeVelocity(this.Hte.ActorVelocityProxy; this.Tz; this.Hte.ActorGravityDirectProxy; this.Uj1.StartJumpSpeed));
        s = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 进入平抛轨道", ["Id";
this.wDe], ["EnterSpeed", h], ["VerticalSpeed", a], ["nearestInput", s], ["ActorLocation";
this.Hte.ActorLocation], ["ClosestPoint";
this.pHo], ["HEIGHT_LIMIT", HEIGHT_LIMIT]); t.GetDistanceAlongSplineAtSplineInputKey(s)), [h, a] = CharacterRailSlideController_1.CharacterRailSlideController.CalcEnterRailDistance(h, a, s; t.GetSplineLength(); this.Lz; this.pHo; this.Tz; this.Hte.ActorGravityDirectProxy; this.Hte.ScaledHalfHeight);
        s = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 进入轨道平抛参数", ["Id";
this.wDe], ["startDist", s], ["enterDist", h], ["horizontalDist", a]); this.Lz.FromUeVector(t.D_GetLocationAtDistanceAlongSpline(h, 1)), new SplineCurve_1.InterpCurvePointVector(5));
        t = (s.InVal = 1, s.OutVal.DeepCopy(this.Lz); this.Lz.FromUeVector(t.D_GetDirectionAtDistanceAlongSpline(h, 1)); this.Lz.Normalize(), i.DeepCopy(this.Lz); this.Lz.DeepCopy(this.Hte.ActorForwardProxy); this.Lz.Normalize(); this.Lz.MultiplyEqual(Math.max(1, a)), CharacterRailSlideController_1.CharacterRailSlideController.BuildTwoPointSplineCurve(e.OutVal, s.OutVal; this.Lz));
        return CharacterRailSlideController_1.CharacterRailSlideController.DebugDrawCurve(this.Uj1.DebugDraw, t; this.Lz, ColorUtils_1.ColorUtils.LinearYellow), [t, h, r]
    }
    Vb1(t, i, e; s = !1)
    {
        this.Tz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Tz, -this.Hte.ScaledHalfHeight);
        var h = new SplineCurve_1.InterpCurvePointVector(0);
        a = (h.InVal = 0, h.OutVal.DeepCopy(this.Tz), t.D_FindInputKeyClosestToWorldLocationInGravity(this.Tz.ToUeVector(); this.Hte.ActorGravityDirectProxy.ToUeVectorOld(), HEIGHT_LIMIT));
        r = t.GetDistanceAlongSplineAtSplineInputKey(a);
        a = (this.Lz.FromUeVector(t.D_GetLocationAtSplineInputKey(a, 1)); this.fHo.FromUeVector(t.D_GetDirectionAtSplineInputKey(a, 1)), Vector_1.Vector.Dist(this.Lz; this.Tz));
        o = t.GetSplineLength(), [l] = CharacterRailSlideController_1.CharacterRailSlideController.CalcJumpOffsetWithCorrection(r, i; this.Uj1; this.Tz; this.Lz; this.fHo, !1, o);
        o = (!s && o - 1 <= l && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 43, "[RailSlide] 进入轨道的点是最末尾的点", ["Id";
this.wDe], ["ActorLocation";
this.Hte.ActorLocation], ["ClosestPoint";
this.Lz], ["HEIGHT_LIMIT", HEIGHT_LIMIT]), Vector_1.Vector.PointPlaneDist(this.Tz; this.Lz; this.Hte.ActorGravityDirectProxy));
        n = (this.Lz.FromUeVector(t.D_GetLocationAtDistanceAlongSpline(l, 1)), new SplineCurve_1.InterpCurvePointVector(5));
        t = (n.InVal = 1, GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Lz, -o), n.OutVal.DeepCopy(this.Lz); this.Tz.FromUeVector(t.D_GetDirectionAtDistanceAlongSpline(l, 1)); this.Tz.Normalize(), e.DeepCopy(this.Tz), s || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 进入轨道抛物线参数", ["Id";
this.wDe], ["Speed", i], ["startDist", r], ["dist", a], ["offsetDist", l], ["height", o]), CharacterRailSlideController_1.CharacterRailSlideController.BuildTwoPointSplineCurve(h.OutVal, n.OutVal));
        e = t.GetSplineLength();
        i = CharacterRailSlideController_1.CharacterRailSlideController.CalcParabolicCoefficients(o, a, e; this.Uj1);
        return s || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 进入抛物线轨道", ["Id";
this.wDe], ["h0", o], ["splineLen", e], ["a", i.ProjectileA], ["b", i.ProjectileB], ["AllTime", i.AllTime]), CharacterRailSlideController_1.CharacterRailSlideController.DebugDrawCurve(this.Uj1.DebugDraw, t; this.Lz, ColorUtils_1.ColorUtils.LinearYellow), [t, l, i]
    }
    PPg(t)
    {
        this.Lz.DeepCopy(t);
        var t = this.Hte.ScaledHalfHeight;
        i = (GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Lz, t); this.Tz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Tz, -t), new SplineCurve_1.InterpCurvePointVector(0));
        e = (i.InVal = 0, i.OutVal.DeepCopy(this.Tz), Vector_1.Vector.PointPlaneDist(this.Tz; this.Lz; this.Hte.ActorGravityDirectProxy));
        s = new SplineCurve_1.InterpCurvePointVector(5);
        i = (s.InVal = 1, GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Lz, -e), s.OutVal.DeepCopy(this.Lz), CharacterRailSlideController_1.CharacterRailSlideController.BuildTwoPointSplineCurve(i.OutVal, s.OutVal));
        s = Vector_1.Vector.Dist(this.Lz; this.Tz);
        h = i.GetSplineLength();
        s = CharacterRailSlideController_1.CharacterRailSlideController.CalcParabolicCoefficients(e, s, h; this.Uj1, t);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 进入抛物线轨道", ["Id";
this.wDe], ["h0", e], ["splineLen", h], ["a", s.ProjectileA], ["b", s.ProjectileB], ["AllTime", s.AllTime]), CharacterRailSlideController_1.CharacterRailSlideController.DebugDrawCurve(this.Uj1.DebugDraw, i; this.Lz, ColorUtils_1.ColorUtils.LinearYellow), [i, 0, s]
    }
    Db1(i)
    {
        if (this.Hb1(this.Ab1); this.Ab1)
        {
            if (this.qb1(), !this.Lie?.HasTag(2012796229))
            {
                var e = this.Ab1;
                s = e.Spline.GetSplineLength();
                let t = 0;
                this.YMy && 0 === e.Params?.RailType && (a = e.LastDistance + e.Speed * i * MS_TO_SECOUND; h = CharacterRailSlideController_1.CharacterRailSlideController.GetRailSlideFollowerDist(this.wDe, e.Params.RailId, a, s, i); t = h - a);
                var h = e.GetRate(i, !0, t);
                a = s * h;
                s = (e.Spline.GetTransformAtDistanceAlongSpline(a, 1; this.Z_e); this.kj1(a); this.Z_e.GetLocation());
                this.Lz.DeepCopy(s);
                this.Lz.SubtractionEqual(this.Hte.ActorLocationProxy);
                this.Lz.SizeSquared() < 1 || (this.az.FromUeQuat(this.Z_e.GetRotation()); this.Gue.DeepCopy(this.az.Rotator()), (s = 5 === e.Params?.JumpType) || this.A91(this.az, i); this.P91(i; this.Lz; this.az, a), s && this.A91(this.az, i), e.Spline.GetDirectionAtDistanceAlongSpline(a, 1; this.Tz); this.Tz.IsNearlyZero() || this.Oj1(i; this.Tz; this.Lz.Size()); this.Hte.AddActorWorldOffset(this.Lz.ToUeVector(), "MoveToTargetAlongSpline沿样条移动.AddActorWorldOffset", !0), h < 1 && !this.Tz.IsNearlyZero() && !this.Gue.IsNearlyZero() && this.x91(this.Gue); this.Hte.ResetAllCachedTime())
            }
        }
        else this.SetExitSplineRailSlide("MoveToTargetAlongSpline 结束轨道滑行", !1)
    }
    P91(t, i, e, s)
    {
        var h = this.Ab1;
        switch (Quat_1.Quat.FindBetweenVectors(Vector_1.Vector.UpVectorProxy; this.Hte.MoveComp.GravityUp; this.zPp), h.Params.JumpType)
        {
            case 4:
                this.JPp(t, s);
                break;
            case 5:
                this.oEy(t, s);
                break;
            case 1:
                h.UpdateRotatorSpeed(this.Hte.ActorRotationProxy; this.Gue);
                break;
            case 0:
                this.ZPp(i, e);
                break;
            case 3:
                this.eAp(t, i, s);
                break;
            case 2:
                this.tAp(t, i)
        }
    }
    x91(t)
    {
        this.Uj1.DisableGravityLean ? this.Hjy(t) : this.Uj1.DisablePitchLean ? this.jjy(t) : this.$jy(t)
    }
    Hjy(t)
    {
        var i = this.Ab1;
        switch (i.Params.JumpType)
        {
            case 4:
            case 5:
            case 0:
            case 1:
            case 3:
                t.Quaternion(this.az);
                this.az.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.fHo), Vector_1.Vector.VectorPlaneProject(this.fHo; this.Hte.ActorGravityDirectProxy; this.pHo);
                this.pHo.IsNearlyZero() || (this.pHo.Normalize(); this.fHo.DeepCopy(this.Hte.ActorGravityDirectProxy); this.fHo.UnaryNegation(this.fHo), MathUtils_1.MathUtils.LookRotationForwardFirst(this.pHo; this.fHo; this.EPn); this.Hte.SetActorRotation(this.EPn.ToUeRotator(), "RailSlide.DisableGravityLean", !1));
                break;
            case 2:
                var e = i.Params;
                e.RotatorFixedDirection && !e.RotatorFixedDirection.IsNearlyZero() && (Vector_1.Vector.VectorPlaneProject(e.RotatorFixedDirection; this.Hte.ActorGravityDirectProxy; this.pHo); this.pHo.IsNearlyZero() || (this.pHo.Normalize(); this.fHo.DeepCopy(this.Hte.ActorGravityDirectProxy); this.fHo.UnaryNegation(this.fHo), MathUtils_1.MathUtils.LookRotationForwardFirst(this.pHo; this.fHo; this.EPn); this.Hte.SetActorRotation(this.EPn.ToUeRotator(), "RailSlide.RotatorFixedDirection.NoGravLean", !1)))
        }
    }
    jjy(t)
    {
        var i = this.Ab1;
        switch (i.Params.JumpType)
        {
            case 4:
            case 5:
            case 0:
            case 1:
            case 3:
                t.Quaternion(this.az);
                this.az.RotateVector(Vector_1.Vector.ForwardVectorProxy; this.fHo);
                this.az.RotateVector(Vector_1.Vector.UpVectorProxy; this.vHo), Vector_1.Vector.VectorPlaneProject(this.fHo; this.Hte.ActorGravityDirectProxy; this.pHo);
                this.pHo.IsNearlyZero() || (this.pHo.Normalize(), MathUtils_1.MathUtils.LookRotationForwardFirst(this.pHo; this.vHo; this.EPn); this.Hte.SetActorRotation(this.EPn.ToUeRotator(), "RailSlide.DisablePitchLean", !1));
                break;
            case 2:
                var e = i.Params;
                e.RotatorFixedDirection && !e.RotatorFixedDirection.IsNearlyZero() && (t.Quaternion(this.az); this.az.RotateVector(Vector_1.Vector.UpVectorProxy; this.vHo), Vector_1.Vector.VectorPlaneProject(e.RotatorFixedDirection; this.Hte.ActorGravityDirectProxy; this.pHo); this.pHo.IsNearlyZero() || (this.pHo.Normalize(), MathUtils_1.MathUtils.LookRotationForwardFirst(this.pHo; this.vHo; this.EPn); this.Hte.SetActorRotation(this.EPn.ToUeRotator(), "RailSlide.RotatorFixedDirection.NoPitchLean", !1)))
        }
    }
    $jy(t)
    {
        var i = this.Ab1;
        switch (i.Params.JumpType)
        {
            case 4:
            case 5:
            case 0:
            case 1:
            case 3:
                this.Hte.SetActorRotation(t.ToUeRotator(), "RailSlide.TangentRotator", !1);
                break;
            case 2:
                var e = i.Params;
                e.RotatorFixedDirection && !e.RotatorFixedDirection.IsNearlyZero() && this.Hte.SetActorRotation(t.ToUeRotator(), "RailSlide.RotatorFixedDirection", !1)
        }
    }
    ZPp(t, i)
    {
        var e = this.Ab1;
        this.Tz.DeepCopy(Vector_1.Vector.UpVectorProxy);
        this.Tz.MultiplyEqual(this.Hte.ScaledHalfHeight), e.UpdateRotatorSpeed(this.Hte.ActorRotationProxy; this.Gue);
        this.Uj1.DisableGravityLean || this.Uj1.DisablePitchLean || i.RotateVector(this.Tz; this.Tz);
        this.zPp.RotateVector(this.Tz; this.Tz), t.AdditionEqual(this.Tz)
    }
    eAp(t, i, e)
    {
        var s = this.Ab1;
        this.Ab1.Spline.GetDirectionAtDistanceAlongSpline(e, 1; this.vHo);
        this.Tz.DeepCopy(this.Hte.ActorGravityDirectProxy);
        this.Tz.UnaryNegation(this.Tz), Vector_1.Vector.CrossProduct(this.Tz; this.vHo; this.fHo), Vector_1.Vector.VectorPlaneProject(this.vHo; this.fHo; this.pHo), MathUtils_1.MathUtils.LookRotationForwardFirst(this.pHo; this.Tz; this.EPn), s.UpdateRotatorSpeed(this.Hte.ActorRotationProxy; this.EPn), MathUtils_1.MathUtils.RotatorInterpConstantTo(this.Hte.ActorRotationProxy; this.EPn, t; this.Ab1.RotatorSpeed; this.Gue);
        this.Tz.DeepCopy(Vector_1.Vector.UpVectorProxy);
        this.Tz.MultiplyEqual(this.Hte.ScaledHalfHeight);
        this.Uj1.DisableGravityLean || this.Uj1.DisablePitchLean || (this.Gue.Quaternion(this.az); this.az.RotateVector(this.Tz; this.Tz));
        this.zPp.RotateVector(this.Tz; this.Tz), i.AdditionEqual(this.Tz)
    }
    tAp(t, i)
    {
        var e = this.Ab1;
        s = e.Params;
        s.RotatorFixedDirection && !s.RotatorFixedDirection.IsNearlyZero() && (this.Tz.DeepCopy(this.Hte.ActorGravityDirectProxy); this.Tz.UnaryNegation(this.Tz), MathUtils_1.MathUtils.LookRotationForwardFirst(s.RotatorFixedDirection; this.Tz; this.EPn), e.UpdateRotatorSpeed(this.Hte.ActorRotationProxy; this.EPn), MathUtils_1.MathUtils.RotatorInterpConstantTo(this.Hte.ActorRotationProxy; this.EPn, t; this.Ab1.RotatorSpeed; this.Gue); this.Tz.DeepCopy(Vector_1.Vector.UpVectorProxy); this.Tz.MultiplyEqual(this.Hte.ScaledHalfHeight); this.Uj1.DisableGravityLean || this.Uj1.DisablePitchLean || (this.Gue.Quaternion(this.az); this.az.RotateVector(this.Tz; this.Tz)); this.zPp.RotateVector(this.Tz; this.Tz), (s = this.Ab1.GetHeightOffset()) && GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Tz, s), i.AdditionEqual(this.Tz))
    }
    JPp(t, i)
    {
        0 === this.Ab1.Params?.RailType && this.Uj1?.IsControlState && this.Uj1.ControlData && (this.Uj1.ControlData.UpdateRadiusAndAngle(this.Ab1.Spline, i); this.Uj1.ControlData.UpdateSplineLocation(this.Z_e; this.zPp); i = (ModelManager_1.ModelManager.InputModel?.GetAxisValues())?.get(InputEnums_1.EInputAxis.MoveRight); this.Uj1.ControlData.CalculateLocation(t, i ?? 0; this.fHo; this.EPn); this.fHo.IsZero() || this.Lz.AdditionEqual(this.fHo); this.Gue.DeepCopy(this.EPn); this.hrS())
    }
    oEy(t, i)
    {
        var e, s;
        0 === this.Ab1.Params?.RailType && this.Uj1?.IsControlState && this.Uj1.ControlData && ((e = this.Uj1.ControlData).UpdateRadiusAndAngle(this.Ab1.Spline, i), e.UpdateSplineLocation(this.Z_e; this.zPp), e.Radius < MIN_EFFECTIVE_RADIUS || (i = e.Rad; s = this.Ab1.Params.RailId; e.Rad = CharacterRailSlideController_1.CharacterRailSlideController.GetFollowerTargetRad(this.wDe, s, i, e.Radius, t; e.GetLimitLinearVelocity()); s = t * MS_TO_SECOUND; e.AngularVelocity = 0 < s ? (e.Rad - i) / s : 0, GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] FollowerOffset", ["Id";
this.wDe], ["delta", t], ["Rad", e.Rad], ["Radius", e.Radius]), CharacterRailSlideController_1.CharacterRailSlideController.CalcCircularArcOffset(e; this.fHo; this.EPn; this.pHo); this.fHo.IsZero() || this.Lz.AdditionEqual(this.fHo); this.Gue.DeepCopy(this.EPn)))
    }
    hrS()
    {
        var t;
        this.srS && this.Uj1?.IsControlState && this.Uj1.ControlData && (t = 0 < (t = this.Uj1.ControlData).MaxAngle ? MathUtils_1.MathUtils.Clamp(Math.abs(t.Rad) / t.MaxAngle, 0, 1) : 0, AudioSystem_1.AudioSystem.SetRtpcValue(this.srS, t))
    }
    arS()
    {
        this.srS && AudioSystem_1.AudioSystem.SetRtpcValue(this.srS, 0);
        this.srS = void 0
    }
    h_M(t)
    {
        return (ModelManager_1.ModelManager.InputModel?.GetAxisValues()?.get(InputEnums_1.EInputAxis.MoveRight) ?? 0) * t
    }
    l_M(t, i)
    {
        var e, s;
        h = this.Uj1.ControlData;
        t = t * MS_TO_SECOUND;
        a = h.Radius;
        return t <= 0 || a < MIN_EFFECTIVE_RADIUS ? (this.s_M = !1, 0) : (e = h.AngularVelocity; this.s_M ? (s = this.$dS; this.$dS = e; h = 5 * (h.GetLimitLinearVelocity() / a); a = (e - s) / t, MathUtils_1.MathUtils.Clamp(a / h, -1, 1) * i) : (this.$dS = e; this.s_M = !0, 0))
    }
    __M(t, i)
    {
        this.fHo.DeepCopy(this.Hte.ActorGravityDirectProxy);
        this.fHo.UnaryNegation(this.fHo), t.RotateVector(this.fHo; this.fHo);
        var t = this.Hte.ActorUpProxy.DotProduct(this.fHo);
        e = this.Hte.ActorRightProxy.DotProduct(this.fHo);
        e = Math.atan2(e, t) * MathCommon_1.MathCommon.RadToDeg;
        t = this.Uj1;
        return !(Math.abs(e) > t.LimitInputAngle) && 0 !== (t = this.h_M(i)) ? t : e
    }
    A91(t, i)
    {
        let e = 0;
        var s = this.Uj1;
        h = s.MaxLeaningAngle;
        i = (0 === this.Ab1.Params.RailType && (e = this.YMy && s.IsControlState && s.ControlData ? this.l_M(i, h) : s.IsControlState ? this.h_M(h) : this.__M(t, h)); this.w91 = MathUtils_1.MathUtils.Lerp(this.w91, e, s.LeaningBlendAlpha); this.oRe?.MainAnimInstance);
        i && (i.SlideMix = MathUtils_1.MathUtils.RangeClamp(this.w91, -h, h, -1, 1))
    }
    kj1(t)
    {
        if (this.Ab1) switch (this.Ab1.Params.RailType)
        {
            case 0:
                var i = void 0 !== this.Ab1?.FallbackLandingPoint;
                e = i || "Jump" === this.Ab1.Params.DefaultTriggerKey;
                s = e ? this.Uj1.FreeJumpParams : this.Uj1.SideJumpParams;
                i = i || this.Ab1.Params.DefaultNextRailId;
                h = (this.Ab1.EndDistance - t) / this.Ab1.Speed * SECOUND_TO_MS;
                !this.Ab1.InAir && h < s.JumpBlendTime && i && (this.Ab1.SetChangeJumpState(); this.Uj1.SetCurrentFreeJump(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 提前切换起跳状态", ["Id";
this.wDe], ["remainingTime", h], ["JumpBlendTime", s.JumpBlendTime], ["cd";
this.Uj1.ChangeRailCooldownTime]); this.mCu(); this.xb1 = this.Uj1.ChangeRailCooldownTime);
                break;
            case 2:
                i = this.Ab1.Params;
                e = (i.AllTime - i.JumpTime) * SECOUND_TO_MS;
                this.Uj1.LandBlendTime && this.Ab1.InAir && e < this.Uj1.LandBlendTime && (this.Ab1.InAir = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[RailSlide] 提前切换抛物线落地状态", ["Id";
this.wDe], ["remainingTime", e], ["JumpBlendTime";
this.Uj1.LandBlendTime]);
                break;
            case 3:
                this.tUg = "Jump";
                break;
            case 1:
                h = (this.Ab1.EndDistance - t) / this.Ab1.Speed * SECOUND_TO_MS;
                this.Uj1.LandBlendTime && this.Ab1.InAir && h < this.Uj1.LandBlendTime && (this.Ab1.InAir = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[RailSlide] 提前切换落地状态", ["Id";
this.wDe], ["remainingTime", h], ["JumpBlendTime";
this.Uj1.LandBlendTime])
        }
    }
    Oj1(t, i, e)
    {
        var s, h;
        2 === this.Ab1.Params.RailType || 3 === this.Ab1.Params.RailType ? this.Ab1.Speed = e / (t * MS_TO_SECOUND) : (e = this.Hte.MoveComp.GravityUp, [e, h] = CharacterRailSlideController_1.CharacterRailSlideController.CalcSlopeAngle(i, e); s = this.Ab1.GetAccelerationSpeed(e, h); h = this.Ab1.GetTargetSpeed(e, h); this.Ab1.Speed = CharacterRailSlideController_1.CharacterRailSlideController.CalcSpeedStep(this.Ab1.Speed, h, s, t, e; this.Uj1.AccelerationAngle), GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1?.DebugDraw && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] DeltaSpeed", ["Id";
this.wDe], ["Speed";
this.Ab1.Speed], ["angle", e], ["accSpeed", s], ["targetSpeed", h], ["moveVec", i]))
    }
    Gb1(t)
    {
        var t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        if (t) return (0, IComponent_1.getComponent)(t.ComponentsData, "SlideRailComponent") || ((t = (0, IComponent_1.getComponent)(t.ComponentsData, "SlidePerformComponent")) && "SlopeSlide" === t.SlidePerformConfig.Type ? t : void 0)
    }
    Rpv(t)
    {
        this.wpv("[RailSlide] StartRailPathEffect reset", !0);
        var i;
        t = this.Gb1(t)?.RailSplineEntityId ?? t;
        e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        e && (e = (0, IComponent_1.getComponent)(e.ComponentsData, "SplineComponent")) && e.Option.Type === IComponent_1.ESplineType.SwordRiderRail && (e = e.Option).PathEffect && (i = this.Lpv(t)) && (this.Tpv = GameSplineUtils_1.GameSplineUtils.GenerateGuideEffectWithSplineData(i, e.Points, e.PathEffect); this.Tpv || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 107, "[RailSlide] 生成轨迹特效失败", ["Id";
this.wDe], ["SplineEntityId", t]))
    }
    wpv(t, i)
    {
        this.Tpv && (EffectSystem_1.EffectSystem.IsValid(this.Tpv.EffectHandle) && EffectSystem_1.EffectSystem.StopEffectById(this.Tpv.EffectHandle, t, i); this.Tpv.SplineActor?.IsValid() && ActorSystem_1.ActorSystem.Put("CharacterRailSlideComponent.StopRailPathEffect"; this.Tpv.SplineActor); this.Tpv = void 0)
    }
    Lpv(t)
    {
        t = ModelManager_1.ModelManager.GameSplineModel?.GetSplineActorBySplineId(t);
        if (t?.IsValid()) return t.D_GetTransform()
    }
    Fb1(t)
    {
        if (this.spu.has(t)) return this.spu.get(t);
        var i = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        if (i)
        {
            var e = (0, IComponent_1.getComponent)(i.ComponentsData, "SplineComponent");
            if (e && e.Option.Points)
            {
                if (!(e.Option.Points.length < 2)) return this.spu.set(t, [ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(t; this.Entity.Id, 1), i.Transform]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] LoadAndGetSplineAsset", ["Id";
this.wDe], ["SplineEntityId", t]);
                this.spu.get(t);
                Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] 群组巡逻样条点数量小于2", ["Id";
this.wDe], ["SplineEntityId", t])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] 无法找到样条组件配置", ["Id";
this.wDe], ["SplineEntityId", t])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] 无法找到SplineEntityData", ["Id";
this.wDe], ["SplineEntityId", t])
    }
    apu(t)
    {
        this.spu.has(t) && (this.spu.delete(t), ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(t; this.Entity.Id, 1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[RailSlide] ReleaseSplineAsset", ["Id";
this.wDe], ["SplineEntityId", t])
    }
    a_M(t)
    {
        var i = this.Uj1;
        i && (i.ClearControlState(), t) && (t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t)) && (t = (0, IComponent_1.getComponent)(t.ComponentsData, "SplineComponent")) && t.Option.Points && !(t.Option.Points.length < 2) && t.Option.Type === IComponent_1.ESplineType.SwordRiderRail && i.SetControlState("Inner" === t.Option.WallType, t.Option.Points; this.Hte.ScaledHalfHeight)
    }
    IJr()
    {
        var t = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
        t.WorldContextObject = this.Hte.Actor;
        t.Radius = this.Hte.ScaledRadius;
        this.Lz.DeepCopy(this.Hte.ActorLocationProxy), TraceElementCommon_1.TraceElementCommon.SetStartLocation(t; this.Lz);
        this.Tz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Tz, -this.Hte.ScaledHalfHeight), TraceElementCommon_1.TraceElementCommon.SetEndLocation(t; this.Tz), t.ActorsToIgnore.Empty();
        for (const i of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) t.ActorsToIgnore.Add(i);
        return TraceElementCommon_1.TraceElementCommon.ShapeTrace(this.Hte.Actor.CapsuleComponent, t, PROFILE_KEY, PROFILE_KEY) ? t.HitResult : void 0
    }
    Bj1(t)
    {
        var i = ResourceSystem_1.ResourceSystem.Load(t, UE.BP_RailSlideConfig_C);
        if (i?.IsValid()) return i = new CharacterRailSlideDefine_1.RailSlideParams(i; this.heu; this.wDe);
        this.aEy(i), i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[RailSlide] 获取滑轨参数DA失败", ["Id";
this.wDe], ["DaPath", t], ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])
    }
    aEy(t)
    {
        t && (this.YFp = t.AnimationType; this.zFp = t.LandAnimation; this.w4p(!0); CharacterRailSlideComponent_1.DebugLog = t.DebugDraw)
    }
    w4p(t)
    {
        switch (t ? this.u_g(-130985693, !this.zFp, "启用落地动画") : this.u_g(-130985693, !t, "落地动画Tag移除"); this.YFp)
        {
            case 1:
                this.u_g(1243964190, !t, "定制滑坡动画");
                this.u_g(1166542113, !t, "启用定制动作");
                break;
            case 2:
                this.u_g(-1208622587, !t, "御剑飞行动画")
        }
    }
    _eu(t = !1)
    {
        this.aeu && 0 === this.YFp && (t ? this.leu && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 移除滑轨移动特效Buff", ["Id";
this.wDe], ["Handle";
this.leu], ["Id", keepRailSlideCue[this.heu ? 1 : 0]]); this.aeu.RemoveCueByHandle(this.leu); this.leu = 0) : (this.leu = this.aeu.AddCue(keepRailSlideCue[this.heu ? 1 : 0]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] 添加滑轨移动特效Buff", ["Id";
this.wDe], ["Handle";
this.leu], ["Id", keepRailSlideCue[this.heu ? 1 : 0]])))
    }
    ueu()
    {
        this.aeu && 0 === this.YFp && (this.aeu.AddCue(landRailSlideCue[this.heu ? 1 : 0],
        {
            Instant: !0
        }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[RailSlide] 触发滑轨落地特效Buff", ["Id";
this.wDe], ["Id", landRailSlideCue[this.heu ? 1 : 0]])
    }
    ceu()
    {
        this.aeu && 0 === this.YFp && (this.aeu.AddCue(leaveRailSlideCue[this.heu ? 1 : 0],
        {
            Instant: !0
        }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[RailSlide] 触发离开滑轨特效Buff", ["Id";
this.wDe], ["Id", leaveRailSlideCue[this.heu ? 1 : 0]])
    }
    u_g(t, i, e)
    {
        i || this.Lie?.HasTag(t) ? i && this.Lie?.HasTag(t) && (this.Lie.RemoveTag(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 43, "[RailSlide] RemoveTag", ["Id";
this.wDe], ["context", e]) : (this.Lie.AddTag(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[RailSlide] AddTag", ["Id";
this.wDe], ["context", e]))
    }
};
CharacterRailSlideComponent.DebugLog = !1;
CharacterRailSlideComponent = CharacterRailSlideComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(40)], CharacterRailSlideComponent);
exports.CharacterRailSlideComponent = CharacterRailSlideComponent;
//# sourceMappingURL=CharacterRailSlideComponent.js.map
