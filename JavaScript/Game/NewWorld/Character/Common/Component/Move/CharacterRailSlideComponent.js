"use strict";
var CharacterRailSlideComponent_1;
__decorate = this && this.__decorate || function (t, i, e, s)
{

    var h;
    a = arguments.length;
    o = a < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, e, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(h = t[r]) && (o = (a < 3 ? h(o) : 3 < a ? h(i, e, o) : h(i, e)) || o);
    return 3 < a && o && Object.defineProperty(i, e, o), o
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CharacterRailSlideComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../Core/Common/Time");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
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
GlobalData_1 = require("../../../../../GlobalData");
InputEnums_1 = require("../../../../../Input/InputEnums");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
ColorUtils_1 = require("../../../../../Utils/ColorUtils");
GravityUtils_1 = require("../../../../../Utils/GravityUtils");
CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes");
CustomMovementDefine_1 = require("./CustomMovementDefine");
keepRailSlideCue = [640018015, 640018016];
leaveRailSlideCue = [640018019, 640018020];
landRailSlideCue = [640018017, 640018018];
PROFILE_KEY = "RailSlide";
DEBUG_RADIUS = 20;
DEBUG_DURATION = 15;
DEBUG_SEGMENTS = 10;
TEN_MS = 166;
MS_TO_SECOUND = .001;
SECOUND_TO_MS = 1e3;
CENTIMETER_TO_METER = .01;
GRAVITY_ACCELERATION_RECIPROCAL = 1 / 980;
ROTATOR_SPEED = .05;
ROTATOR_SPEED_CHANGE_RATE = .05;
HEIGHT_LIMIT = 800;
CHECK_RAIL_INTERNAL_TIME = 100;
KATIXIYA_ROLE_ID = 1409;
MIN_ENTER_RAIL_DISTANCE = 100;
class RailSlideJumpParams
{

    constructor()
    {

        this.BaseJumpHeight = 50;
        this.BaseJumpDistanceRate = .5;
        this.MaxJumpDistance = 1e3;
        this.MaxJumpHeight = 300;
        this.JumpAcceleration = -1e3;
        this.TargetSpeedForJump = 300;
        this.AllTimeForJump = 800;
        this.JumpBlendTime = 200;
        this.LandBlendTime = 0
    }
    InitSideJump(t, i)
    {

        this.BaseJumpDistanceRate = t.基础跳远倍率;
        this.BaseJumpHeight = t.基础跳跃高度;
        this.MaxJumpDistance = t.最大跳跃距离;
        this.MaxJumpHeight = t.最大跳跃高度;
        this.JumpAcceleration = i ? t["起跳加速度-卡提西亚"] : t.起跳加速度;
        this.TargetSpeedForJump = t.起跳目标速度;
        this.AllTimeForJump = t.跳跃空中总时长;
        this.JumpBlendTime = i ? t["起跳时长-卡提西亚"] : t.起跳时长;
        this.LandBlendTime = i ? t["落地时长-卡提西亚"] : t.落地时长
    }
    InitFreeJump(t)
    {

        this.BaseJumpDistanceRate = t.前向基础跳远倍率;
        this.BaseJumpHeight = t.前向基础跳跃高度;
        this.MaxJumpDistance = t.前向最大跳跃距离;
        this.MaxJumpHeight = t.前向最大跳跃高度;
        this.JumpAcceleration = t.前向起跳加速度;
        this.TargetSpeedForJump = t.前向起跳目标速度;
        this.AllTimeForJump = t.前向跳跃空中总时长;
        this.JumpBlendTime = t.前向起跳时长;
        this.LandBlendTime = t.前向落地时长
    }
}
class RailSlideParams
{

    constructor(i, t)
    {

        if (this.InitSpeed = 700; this.BaseTargetSpeed = 1e3; this.BaseAcceleration = 300; this.AccelerationForUp = -300; this.TargetSpeedForUp = 700; this.AccelerationForDown = 300; this.TargetSpeedForDown = 1e3; this.AccelerationAngle = 20; this.MaxLandSpeed = 2e3; this.MinLandSpeed = 500; this.SideJumpParams = void 0; this.FreeJumpParams = void 0; this.LeaningBlendAlpha = .1; this.MaxLeaningAngle = 45; this.LimitInputAngle = 5; this.ChangeRailCooldownTime = 1e3; this.ChangeRailDistance = 1e3; this.ChangeRailHeight = 400; this.ChangeRailSpeed = 1e3; this.StartJumpSpeed = 1e3; this.InterruptSkillList = []; this.MoveCurve = void 0; this.TagList = []; this.DebugDraw = !1; this.LandAnimation = !1; this.SpecialAnimation = !1; this.__g = !1, i)
        {

            this.InitSpeed = i.初始速度;
            this.BaseTargetSpeed = i.基础目标速度;
            this.BaseAcceleration = i.基础加速度;
            this.AccelerationForUp = i.上坡加速度;
            this.AccelerationForDown = i.下坡加速度;
            this.TargetSpeedForUp = i.上坡目标速度;
            this.TargetSpeedForDown = i.下坡目标速度;
            this.AccelerationAngle = i.最大加速度角度;
            this.MaxLandSpeed = i.落地最大速度;
            this.MinLandSpeed = i.落地最小速度;
            this.SideJumpParams = new RailSlideJumpParams;
            this.SideJumpParams.InitSideJump(i, t);
            this.StartJumpSpeed = i.初始进入轨道速度;
            this.LeaningBlendAlpha = i.倾斜输入插值;
            this.MaxLeaningAngle = i.最大倾斜角度;
            this.LimitInputAngle = i.限制输入角度;
            this.ChangeRailCooldownTime = i.切换轨道CD;
            this.ChangeRailDistance = i.切换轨道水平距离;
            this.ChangeRailHeight = i.切换轨道垂直距离;
            this.ChangeRailSpeed = i.切换轨道基速度;
            this.MoveCurve = (t ? i["位移曲线-卡提西亚"] : i.位移曲线).FloatCurve;
            this.DebugDraw = i.DebugDraw;
            this.LandAnimation = i.是否有落地动画 || (t ?? !1);
            this.SpecialAnimation = i.是否启用定制动作;
            this.FreeJumpParams = new RailSlideJumpParams;
            this.FreeJumpParams.InitFreeJump(i);
            for (let t = 0; t < i.打断技能列表.Num(); t++) this.InterruptSkillList.push(i.打断技能列表.Get(t));
            for (let t = 0; t < i.期间Tag.GameplayTags.Num(); t++) this.TagList.push(i.期间Tag.GameplayTags.Get(t).TagId)
        }
    }
    IsCurrentFreeJump()
    {

        return this.__g
    }
    SetCurrentFreeJump(t)
    {

        this.__g = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 设置前跳参数", ["value", t])
    }
    get BaseJumpHeight()
    {

        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).BaseJumpHeight
    }
    get BaseJumpDistanceRate()
    {

        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).BaseJumpDistanceRate
    }
    get MaxJumpDistance()
    {

        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).MaxJumpDistance
    }
    get MaxJumpHeight()
    {

        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).MaxJumpHeight
    }
    get JumpAcceleration()
    {

        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).JumpAcceleration
    }
    get TargetSpeedForJump()
    {

        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).TargetSpeedForJump
    }
    get AllTimeForJump()
    {

        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).AllTimeForJump
    }
    get JumpBlendTime()
    {

        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).JumpBlendTime
    }
    get LandBlendTime()
    {

        return (this.__g && this.FreeJumpParams ? this.FreeJumpParams : this.SideJumpParams).LandBlendTime
    }
}
class RailData
{

    constructor(t, i, e, s, h)
    {

        this.Spline = void 0;
        this.Config = void 0;
        this.Params = void 0;
        this.InAir = !1;
        this.AllowInputChangeRail = !1;
        this.Speed = 0;
        this.RailInfo = void 0;
        this.FallbackLandingPoint = void 0;
        this.InChangeJumpState = !1;
        this.LastDistance = 0;
        this.EndDistance = 0;
        this.RotatorSpeed = 1;
        this.ChangeJumpTime = 0;
        this.Config = t;
        this.Spline = i;
        this.LastDistance = e;
        this.EndDistance = s;
        this.Params = h;
        this.InAir = 2 === h.RailType || 3 === h.RailType || 1 === h.RailType && 0 !== t.LandBlendTime
    }
    CheckEnd()
    {

        return this.LastDistance >= this.EndDistance
    }
    GetRate(t; i = !0)
    {

        var e = this.Spline.GetSplineLength();
        if (2 === this.Params.RailType || 3 === this.Params.RailType)
        {

            var s = this.Params;
            h = Math.min(t * MS_TO_SECOUND + s.JumpTime, s.AllTime);
            const a = this.Config.MoveCurve.GetFloatValue(h / s.AllTime);
            return i && (s.JumpTime = h; s.LastRate = Math.min(1, a); this.LastDistance = e * a), a
        }
        if (this.LastDistance >= e) return 1;
        h = this.Speed * t * MS_TO_SECOUND;
        const a = Math.min((this.LastDistance + h) / e, 1);
        return i && (this.LastDistance += h), a
    }
    GetHeightOffset()
    {

        var t, i, e;
        return 2 === this.Params.RailType || 3 === this.Params.RailType ? (i = (t = this.Params).ProjectileA; e = t.ProjectileB; e = i * (i = t.LastRate * t.Length) * i + e * i, CharacterRailSlideComponent.DebugLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[RailSlide] 抛物线偏移", ["height", e], ["Length", t.Length], ["rate", t.LastRate]), e) : 0
    }
    SetRailInfo(t, i, e)
    {

        if (this.RailInfo = t; this.Speed = i; 0 === this.Params.RailType && (this.RotatorSpeed = e?.RotatorSpeed ?? 1); 0 === this.Params.RailType && t?.ExchangeRailConfigs)
            for (const s of t.ExchangeRailConfigs)
                if (s.NextRails)
                    for (const h of s.NextRails) h.IsFallbackRail && (this.Params.DefaultNextRailId = h.TargetRailEntityId; this.Params.DefaultTriggerKey = h.TriggerKey);
        i = this.RailInfo?.SlidePerformConfig;
        "SlopeSlide" === i?.Type && i.FallbackLandingPointId && (e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(i.FallbackLandingPointId))?.Transform?.Pos && (this.FallbackLandingPoint = Vector_1.Vector.Create(); this.FallbackLandingPoint.FromConfigVector(e?.Transform?.Pos))
    }
    SetChangeJumpState()
    {

        this.ChangeJumpTime = Time_1.Time.Now;
        this.InChangeJumpState = !0;
        this.InAir = !0
    }
    UpdateRotatorSpeed(t, i)
    {

        switch (this.Params.RailType)
        {

            case 0:
                this.RotatorSpeed = MathUtils_1.MathUtils.Lerp(this.RotatorSpeed, 1, ROTATOR_SPEED_CHANGE_RATE);
                break;
            case 2:
            case 3:
                1 === this.RotatorSpeed && (0 !== this.Config.ChangeRailSpeed ? (s = this.Params.AllTime * SECOUND_TO_MS; e = Math.max(Math.abs(i.Pitch - t.Pitch), Math.abs(i.Yaw - t.Yaw), Math.abs(i.Roll - t.Roll)); this.RotatorSpeed = Math.max(e / s, ROTATOR_SPEED)) : this.RotatorSpeed = ROTATOR_SPEED);
                break;
            case 1:
                var e, s;
                1 === this.RotatorSpeed && (0 !== this.Config.ChangeRailSpeed ? (e = this.Spline.GetSplineLength() / this.Config.ChangeRailSpeed * SECOUND_TO_MS; s = Math.max(Math.abs(i.Pitch - t.Pitch), Math.abs(i.Yaw - t.Yaw), Math.abs(i.Roll - t.Roll)); this.RotatorSpeed = Math.max(s / e, ROTATOR_SPEED)) : this.RotatorSpeed = ROTATOR_SPEED)
        }
        CharacterRailSlideComponent.DebugLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[RailSlide] UpdateRotatorSpeed", ["RotatorSpeed";
this.RotatorSpeed], ["cur", t], ["rot", i])
    }
    GetDefualtTriggerKey()
    {

        if (0 === this.Params?.RailType) return this.Params.DefaultTriggerKey
    }
    GetAccelerationSpeed(t, i)
    {

        return this.InChangeJumpState ? this.Config.JumpAcceleration : t < 1 ? this.Config.BaseAcceleration : 0 < i ? this.Config.AccelerationForUp : this.Config.AccelerationForDown
    }
    GetTargetSpeed(t, i)
    {

        return this.InChangeJumpState ? this.Config.TargetSpeedForJump : t < 1 ? this.RailInfo?.SlideSpeed ?? this.Config.BaseTargetSpeed : 0 < i ? this.RailInfo?.UpSpeed ?? this.Config.TargetSpeedForUp : this.RailInfo?.DownSpeed ?? this.Config.TargetSpeedForDown
    }
}
let CharacterRailSlideComponent = CharacterRailSlideComponent_1 = class CharacterRailSlideComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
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
        this.RPg = !1;
        this.Uj1 = void 0;
        this.Ab1 = void 0;
        this.Pb1 = new Map;
        this.Shf = [];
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
        this.tUg = void 0;
        this.LPg = (t, i) =>
        {

            this.Ab1 && (t ? (t = this.wPg(); this.Bb1(t, "定点抛物线跳跃")) : (t = this._z1(i, !0); this.Bb1(t, "轨道自由抛物线跳跃")), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42, "[RailSlide] 轨道自由/定点起跳", ["railId", i], ["JumpBlendTime";
this.Uj1.JumpBlendTime])
        };
        this.xb1 = 0;
        this.ffu = 0;
        this.w91 = 0;
        this.spu = new Map;
        this.ero = (t, i, e) =>
        {

            var s = this.Uj1?.InterruptSkillList.includes(i);
            t === this.Entity.Id && s ? this.SetExitSplineRailSlide("使用了技能" + i) : s || Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[RailSlide] 使用了技能，但不在打断列表中，不打断滑轨，如有需要请手动添加到BP_RailSlideConfig", ["SkillId", i])
        };
        this.OnTeleportStart = () =>
        {

            this.SetExitSplineRailSlide("触发传送")
        };
        this.hJl = () =>
        {

            this.SetExitSplineRailSlide("角色死亡")
        };
        this.heu = !1;
        this.leu = 0
    }
    static get Dependencies()
    {

        return [3, 191, 188]
    }
    OnStart()
    {

        return this.Hte = this.Entity.GetComponent(3);
        this.Lie = this.Entity.GetComponent(220);
        this.mBe = this.Entity.GetComponent(188);
        this.oRe = this.Entity.GetComponent(190);
        this.aeu = this.Entity.GetComponent(241), !0
    }
    OnEnd()
    {

        return this.Ob1(), !0
    }
    OnTick(t)
    {

        0 !== t && this.Tb1 && (this.jsu || (t = Math.min(t * ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation, TEN_MS); this.sRc(t); this.Db1(t); this.Wnr.DeepCopy(this.Hte.ActorLocationProxy)); this.jsu ? (Vector_1.Vector.VectorPlaneProject(this.Hte.ActorForwardProxy; this.Hte.ActorGravityDirectProxy; this.Lz); this.Hte?.SetInputDirect(this.Lz); this.Hte?.SetInputFacing(this.Lz); this.Ob1()) : this.Hte?.ClearInput(!0, !1))
    }
    StartRailSlide(t, i, e)
    {

        if (this.Tb1) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 42, "[RailSlide] 重复触发进入轨道滑行");
        else if (this.Uj1 = this.Bj1(i); this.Uj1 && (this.Bb1(this.lz1(t), "进入轨道滑行"); this.Ab1))
        {

            this.Hte?.Actor.KuroSetMovementMode(
            {

                Mode: 3,
                Context: "[CharacterRailSlideComponent.StartRailSlide] Reset MovementMode"
            }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ForceReleaseInput, "CharacterRailSlideComponent.StartRailSlide");
            this.jsu = !1;
            this.hYu = !1;
            this.Tb1 = !0;
            this.xb1 = 0;
            this.mCu();
            this.Lie.AddTag(-1697149502);
            this.Entity.GetComponent(50)?.SetLockedRotation(!0);
            this.Wnr.DeepCopy(this.Hte.ActorLocationProxy), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 42, "[RailSlide] 开始轨道滑行");
            i = this.Entity?.GetComponent(44);
            i && this.Ab1.RailInfo && i.StopAllSkills("开始轨道移动"), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharUseSkill; this.ero), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart; this.OnTeleportStart), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.hJl);
            for (const s of this.Uj1.TagList) this.Lie?.AddTag(s);
            e && this.Shf.push(e)
        }
    }
    SetExitSplineRailSlide(t; i = !0)
    {

        this.jsu = !0;
        this.hYu = i, Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 42, "[RailSlide] 退出轨道滑行", ["Context", t])
    }
    Ob1()
    {

        if (this.Tb1)
        {

            if (this._eu(!0); this.Uj1?.TagList)
                for (const t of this.Uj1.TagList) this.Lie?.RemoveTag(t);
            this.Uj1 = void 0;
            this.Ab1 = void 0;
            this.bb1 = !1;
            this.Tb1 = !1;
            this.xb1 = 0;
            this.mCu();
            this.iUg();
            this.Entity?.GetComponent(50)?.SetLockedRotation(!1);
            this.Hte && this.mBe?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.RailSlide && (this.IJr() ? (this.Hte?.Actor.KuroSetMovementMode(
            {

                Mode: 1,
                Context: "[CharacterRailSlideComponent.ExitSplineRailSlide] Walking"
            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 退出轨道滑行，Walking")) : (this.Hte?.Actor.KuroSetMovementMode(
            {

                Mode: 3,
                Context: "[CharacterRailSlideComponent.ExitSplineRailSlide] Falling"
            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 退出轨道滑行，Falling"))), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharUseSkill; this.ero), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart; this.OnTeleportStart), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.hJl);
            for (const i of this.Shf) i?.(this.hYu);
            this.Shf = [];
            this.jsu = !1;
            this.hYu = !1
        }
    }
    iUg()
    {

        this.Lie?.RemoveTag(-1697149502);
        this.Lie?.RemoveTag(-1254507003);
        this.Lie?.RemoveTag(-814414577);
        this.Lie?.RemoveTag(-148867349)
    }
    qb1()
    {

        var t;
        this.bb1 || (this.Uj1?.LandBlendTime || 0 === this.Ab1?.Params?.RailType || 4 === this.Ab1?.Params?.RailType) && (this.Lie.AddTag(-1254507003); this.Hte?.Actor.KuroSetMovementMode(
        {

            Mode: 6,
            CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RAIL_SLIDE,
            Context: "[CharacterRailSlideComponent.EnterSplineRailSlide]"
        }); this.bb1 = !0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入轨道");
        this.Ab1 && (!this.Rb1 && this.Ab1.InAir ? (t = this.tUg ?? this.Ab1.GetDefualtTriggerKey(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 滑轨跳跃", ["Key", t]); this.Rb1 = !0; this.u_g(-814414577, !1, "滑轨跳跃"), "Jump" === t ? this.u_g(1442654313, !1, "滑轨跳跃.前向") : "Right" === t ? this.u_g(-1810035083, !1, "滑轨跳跃.右侧") : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 左侧滑轨跳跃 [没有tag]")) : this.Rb1 && !this.Ab1.InAir && (this.Rb1 = !1; this.tUg = void 0; this.u_g(-814414577, !0, "滑轨跳跃"); this.u_g(1442654313, !0, "滑轨跳跃.前向"); this.u_g(-1810035083, !0, "滑轨跳跃.右侧")))
    }
    lz1(t)
    {

        var i = this.Gb1(t);
        if (0 === (i?.RailSplineEntityId ?? t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 没有样条配置");
        else
        {

            var e = this.Fb1(i?.RailSplineEntityId ?? t);
            if (e)
            {

                var s, h;
                e = e[0];
                a = Vector_1.Vector.Create();
                e = this.Nb1(e, a);
                if (e) return s = e[0];
                h = e[1];
                e = e[2];
                h = {

                    RailType: 1,
                    JumpType: 1,
                    ConnectionNextRail: t,
                    ConnectionStartDistance: h,
                    RotatorFixedDirection: a
                }, (a = new RailData(this.Uj1, s, 0; s.GetSplineLength(), h)).SetRailInfo(i, e; this.Ab1), a
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "[RailSlide] 没有样条配置", ["splineId", i?.RailSplineEntityId ?? t])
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
                    JumpType: 1,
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
                }, (a = new RailData(this.Uj1, e, 0; e.GetSplineLength(), i)).SetRailInfo(s, h; this.Ab1), a
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "[RailSlide] 没有样条配置", ["splineId", s.RailSplineEntityId])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "[RailSlide] 没有轨道配置", ["railId", t])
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
                JumpType: 1,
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
            }, (s = new RailData(this.Uj1, i, 0; i.GetSplineLength(), e)).SetRailInfo(t, h; this.Ab1), s
        }
    }
    jb1(i, e)
    {

        var s = this.Gb1(i);
        if (0 === (s?.RailSplineEntityId ?? i)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 没有样条配置");
        else
        {

            var h = this.Fb1(s?.RailSplineEntityId ?? i);
            if (h)
            {

                var a = MathUtils_1.MathUtils.Clamp(this.Ab1?.Speed ?? s?.SlideSpeed ?? this.Uj1.InitSpeed; this.Uj1.MinLandSpeed; this.Uj1.MaxLandSpeed);
                o = h[0];
                r = new SplineCurve_1.SplineCurve;
                r.Init(o.SplineCurves.Position, o.SplineCurves.ReparamTable.Points, o.SplineCurves.Rotation, o.SplineCurves.Scale), h[1] && r.SetSplineTransform(h[1], !1);
                let t = void 0;
                t = s ?
                {

                    RailType: 0,
                    JumpType: 2,
                    DefaultNextRailId: 0,
                    DefaultTriggerKey: "Left",
                    RailId: i
                } :
                {

                    RailType: 4,
                    JumpType: 0
                };
                o = new RailData(this.Uj1, r, e; r.GetSplineLength(), t);
                return o.SetRailInfo(s, a; this.Ab1);
                o.AllowInputChangeRail = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入样条轨道", ["railId", i], ["Speed", a], ["startDist", e]);
                this.apu(s?.RailSplineEntityId ?? i), o
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "[RailSlide] 没有样条配置", ["splineId", s?.RailSplineEntityId ?? i])
        }
    }
    OnJump()
    {

        if (4 === this.Ab1?.Params?.RailType) this.SetExitSplineRailSlide("跳跃输入退出轨道滑行");
        this.Shf.push(() =>
        {

            this.Entity.GetComponent(191).TrySetGlide()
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
        return this.DPg() ? (e = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[RailSlide] 准备定点起跳")) : this.zDu(t) && (i = !0) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[RailSlide] 准备同轨道起跳"), !(!i && !e || (this.Ab1.SetChangeJumpState(); this.mCu(); this.xb1 = this.Uj1.JumpBlendTime; this.Uj1.JumpBlendTime > TimerSystem_1.MIN_TIME ? TimerSystem_1.TimerSystem.Delay(() =>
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
        return 0 === this.Ab1?.Params?.RailType && !((i = this.Ab1.Spline?.GetSplineLength() ?? 0) <= 0 || !t || !(t = this._z1(t, !0, !0)) || !t.Params || 2 !== t.Params.RailType && 3 !== t.Params.RailType || (e = t.Params.ConnectionStartDistance; t = MIN_ENTER_RAIL_DISTANCE + this.Uj1.LandBlendTime * t.Speed * MS_TO_SECOUND, i <= e) || i - e < t)
    }
    Bb1(t, i)
    {

        0 === t?.Params?.RailType ? (this.ueu(); this._eu()) : 0 === this.Ab1?.Params?.RailType && (this.ceu(); this._eu(!0));
        this.Ab1 = t;
        this.mCu(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] " + i)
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
            i && 0 !== i && this.Pb1.has(i = 0 < i ? "Right" : "Left") && ((e = this.Ab1.LastDistance + this.Uj1.JumpBlendTime * this.Ab1.Speed * MS_TO_SECOUND) < this.Ab1.Spline.GetSplineLength() && (this.Ab1.EndDistance = e); t.DefaultNextRailId = this.Pb1.get(i)[0]; t.DefaultTriggerKey = i; this.tUg = i)
        }
    }
    zou(t)
    {

        if (0 !== t.NextRails.length)
        {

            let i = 0;
            i = t.MaxExchangeDistance ? t.MaxExchangeDistance * t.MaxExchangeDistance : this.Uj1.ChangeRailDistance * this.Uj1.ChangeRailDistance;
            var e = t.MaxExchangeHigh ?? this.Uj1.ChangeRailHeight;
            for (const _ of t.NextRails)
            {

                var s = _.TargetRailEntityId;
                h = this.Gb1(s);
                if (h)
                {

                    var a = this.Fb1(h.RailSplineEntityId)?.[0];
                    if (a)
                    {

                        this.Tz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Tz, -this.Hte.ScaledHalfHeight);
                        var o = a.D_FindInputKeyClosestToWorldLocationInGravity(this.Hte.ActorLocation; this.Hte.ActorGravityDirectProxy.ToUeVectorOld(), HEIGHT_LIMIT);
                        r = (this.Lz.FromUeVector(a.D_GetLocationAtSplineInputKey(o, 1)), GravityUtils_1.GravityUtils.GetDistSquared2dForActor(this.Hte; this.Lz; this.Tz));
                        l = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.Tz) - GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.Lz);
                        n = r < i && Math.abs(l) < e || this.DPg();
                        let t = n;
                        !n || (this.fHo.FromUeVector(a.D_GetDirectionAtSplineInputKey(o, 1)); o = a.GetDistanceAlongSplineAtSplineInputKey(o); o = this.Zou(o; this.Ab1.Speed; this.Tz; this.Lz; this.fHo, !0); t = this.Jou(o[0], o[1], a)) || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 轨道切入点在身后", ["NextRailId", s], ["SplineId", h.RailSplineEntityId]);
                        o = this.Pb1.has(_.TriggerKey);
                        !o && n && t && (this.fCu(s, _.TriggerKey, !1, h.RailSplineEntityId), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入切换轨道范围内", ["NextRailId", s], ["SplineId", h.RailSplineEntityId], ["在范围内", n], ["目标点在前方", t], ["DistSquared", r], ["height", l], ["ExchangeDistanceSquared", i], ["ExchangeHeight", e]), !o || n && t || (this.fCu(s, _.TriggerKey, !0, h.RailSplineEntityId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 离开切换轨道范围", ["NextRailId", s], ["SplineId", h.RailSplineEntityId], ["在范围内", n], ["目标点在前方", t], ["DistSquared", r], ["height", l], ["ExchangeDistanceSquared", i], ["ExchangeHeight", e]))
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

        if (i) switch (t)
        {

            case "Left":
                this.Lie?.RemoveTag(1819726244), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 移除Tag能够左跳");
                break;
            case "Right":
                this.Lie?.RemoveTag(-1158672660), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 移除Tag能够右跳");
                break;
            case "Jump":
                this.Lie?.RemoveTag(11899082), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 移除Tag能够前跳")
        }
        else switch (t)
        {

            case "Left":
                this.Lie?.AddTag(1819726244), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 添加Tag能够左跳");
                break;
            case "Right":
                this.Lie?.AddTag(-1158672660), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 添加Tag能够右跳");
                break;
            case "Jump":
                this.Lie?.AddTag(11899082), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 添加Tag能够前跳")
        }
    }
    Jou(t, i, e)
    {

        var s = e.GetSplineLength();
        if (s < t + i) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 切换轨道目标点离终点小于一个起跳距离", ["speed";
this.Ab1.Speed], ["offsetDist", t], ["splineLength", s]), !1;
        this.Tz.FromUeVector(e.D_GetLocationAtDistanceAlongSpline(t, 1));
        this.fHo.FromUeVector(e.D_GetDirectionAtDistanceAlongSpline(t, 1));
        s = Math.min(this.Ab1.Spline.GetSplineLength(), i + this.Ab1.LastDistance);
        return this.Ab1.Spline.GetLocationAtDistanceAlongSpline(s, 1; this.pHo), GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1.DebugDraw && (this.Fih(this.pHo.ToUeVector(), ColorUtils_1.ColorUtils.LinearYellow); this.Fih(this.Tz.ToUeVector(), ColorUtils_1.ColorUtils.LinearCyan));
        this.Tz.SubtractionEqual(this.pHo), 0 < this.Tz.DotProduct(this.fHo)
    }
    enu(t, i, e, s, h, a, o)
    {

        var r = Vector_1.Vector.PointPlaneDist(a, h; this.Hte.ActorGravityDirectProxy);
        l = Math.max(r; this.Hte.ScaledHalfHeight);
        n = i * GRAVITY_ACCELERATION_RECIPROCAL;
        n = (Math.sqrt(n * n + 2 * l * GRAVITY_ACCELERATION_RECIPROCAL) - n) * t;
        let _ = Math.max(MIN_ENTER_RAIL_DISTANCE, n) + e;
        return (_ = 0 === e && (o = Vector_1.Vector.PointPlaneDist(h, a, o)) < 0 ? Math.max(_ + o, 1) : _) >= s && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 42, "[RailSlide] 进入轨道的点是最末尾的点", ["ActorLocation", h], ["ClosestPoint", a], ["HEIGHT_LIMIT", HEIGHT_LIMIT]); _ = s - 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入轨道平抛参数", ["height", l], ["planeDist", r], ["startDist", e], ["enterDist", _], ["horizontalDist", n], ["Velocity";
this.Hte.ActorVelocityProxy.Size()], ["EnterSpeed", t], ["VerticalSpeed", i]), [_, n]
    }
    Nb1(t, i)
    {

        this.Lz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Lz, -this.Hte.ScaledHalfHeight);
        var e = new SplineCurve_1.InterpCurvePointVector(5);
        s = (e.InVal = 0, e.OutVal.DeepCopy(this.Lz), t.D_FindInputKeyClosestToWorldLocationInGravity(this.Lz.ToUeVector(); this.Hte.ActorGravityDirectProxy.ToUeVectorOld(), HEIGHT_LIMIT));
        this.pHo.FromUeVector(t.D_GetLocationAtSplineInputKey(s, 1));
        this.Tz.FromUeVector(t.D_GetDirectionAtSplineInputKey(s, 1));
        this.Tz.Normalize();
        let h = this.Uj1.StartJumpSpeed;
        var a = this.Hte.ActorVelocityProxy.IsNearlyZero();
        o = (this.fHo.DeepCopy(this.Hte.ActorVelocityProxy); this.fHo.DotProduct(this.Tz));
        o = (0 < o && !a && (h = o); this.fHo.DotProduct(this.Hte.ActorGravityDirectProxy));
        let r = 0;
        0 < o && !a && (r = o);
        var a = Math.sqrt(h * h + r * r);
        o = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入平抛轨道", ["EnterSpeed", h], ["VerticalSpeed", r], ["nearestInput", s], ["ActorLocation";
this.Hte.ActorLocation], ["ClosestPoint";
this.pHo], ["HEIGHT_LIMIT", HEIGHT_LIMIT]); t.GetDistanceAlongSplineAtSplineInputKey(s)), [s, o] = this.enu(h, r, o; t.GetSplineLength(); this.Lz; this.pHo; this.Tz);
        l = (this.Lz.FromUeVector(t.D_GetLocationAtDistanceAlongSpline(s, 1)), new SplineCurve_1.InterpCurvePointVector(5));
        t = (l.InVal = 1, l.OutVal.DeepCopy(this.Lz); this.Lz.FromUeVector(t.D_GetDirectionAtDistanceAlongSpline(s, 1)); this.Lz.Normalize(), i.DeepCopy(this.Lz); this.Lz.DeepCopy(this.Hte.ActorForwardProxy); this.Lz.Normalize(); this.Lz.MultiplyEqual(Math.max(1, o)), e.ArriveTangent.DeepCopy(this.Lz), e.LeaveTangent.DeepCopy(this.Lz), new SplineCurve_1.SplineCurve);
        return t.InitPoints([e, l]), GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1.DebugDraw && this.$b1(t), [t, s, a]
    }
    Zou(t, i, e, s, h, a; o = !1)
    {

        var r = this.Uj1.JumpAcceleration;
        l = this.Uj1.TargetSpeedForJump;
        n = Math.abs((l - i) / r);
        _ = this.Uj1.JumpBlendTime * MS_TO_SECOUND;
        let S = 0;
        d = t;
        return _ < n ? a && (S = i * _ + r * _ * _ * .5, d += S) : a && (S = i * n + r * n * n * .5 + l * (_ - n), d += S), d += l * this.Uj1.AllTimeForJump * MS_TO_SECOUND * this.Uj1.BaseJumpDistanceRate;
        0 === t && (a = Vector_1.Vector.PointPlaneDist(e, s, h), o || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] GetOffsetRailDistance", ["horizontal", a], ["offsetDist", d], ["loc", e], ["nearest", s]), a < 0) && (d += a), o || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] GetOffsetRailDistance", ["s", S], ["v0", i], ["v1", l], ["t0", _], ["t1", n], ["a0", r]), [Math.max(MIN_ENTER_RAIL_DISTANCE, d), S]
    }
    Vb1(t, i, e; s = !1)
    {

        this.Tz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Tz, -this.Hte.ScaledHalfHeight);
        var h = new SplineCurve_1.InterpCurvePointVector(0);
        a = (h.InVal = 0, h.OutVal.DeepCopy(this.Tz), t.D_FindInputKeyClosestToWorldLocationInGravity(this.Tz.ToUeVector(); this.Hte.ActorGravityDirectProxy.ToUeVectorOld(), HEIGHT_LIMIT));
        o = t.GetDistanceAlongSplineAtSplineInputKey(a);
        a = (this.Lz.FromUeVector(t.D_GetLocationAtSplineInputKey(a, 1)); this.fHo.FromUeVector(t.D_GetDirectionAtSplineInputKey(a, 1)), Vector_1.Vector.Dist(this.Lz; this.Tz));
        r = t.GetSplineLength();
        let l = this.Zou(o, i; this.Tz; this.Lz; this.fHo, !1, s)[0];
        l >= r && (s || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 42, "[RailSlide] 进入轨道的点是最末尾的点", ["ActorLocation";
this.Hte.ActorLocation], ["ClosestPoint";
this.Lz], ["HEIGHT_LIMIT", HEIGHT_LIMIT]); l = r - 1);
        var r = Vector_1.Vector.PointPlaneDist(this.Tz; this.Lz; this.Hte.ActorGravityDirectProxy);
        n = (this.Lz.FromUeVector(t.D_GetLocationAtDistanceAlongSpline(l, 1)), new SplineCurve_1.InterpCurvePointVector(5));
        t = (n.InVal = 1, GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Lz, -r), n.OutVal.DeepCopy(this.Lz); this.Tz.FromUeVector(t.D_GetDirectionAtDistanceAlongSpline(l, 1)); this.Tz.Normalize(), e.DeepCopy(this.Tz), s || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入轨道抛物线参数", ["Speed", i], ["startDist", o], ["dist", a], ["offsetDist", l], ["height", r]), new SplineCurve_1.SplineCurve);
        e = (t.InitPoints([h, n]), GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1.DebugDraw && this.$b1(t), r);
        i = Math.log10(Math.max(1, Math.min(this.Uj1.MaxJumpDistance, a) * CENTIMETER_TO_METER)) * this.Uj1.MaxJumpHeight + this.Uj1.BaseJumpHeight + (0 < r ? r : 0);
        o = t.GetSplineLength();
        h = o;
        n = Math.sqrt(i * (i - e));
        a = 2 * (i + n) / h;
        r = -1 * (2 * i + 2 * n - e) / h / h;
        n = this.Uj1.AllTimeForJump * MS_TO_SECOUND;
        return s || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入抛物线轨道", ["h0", e], ["h1", i], ["d", h], ["a", r], ["b", a], ["splineLen", o], ["AllTime", n]), [t, l,
        {

            Length: o,
            Height0: e,
            AllTime: n,
            ProjectileA: r,
            ProjectileB: a
}]
    }
    PPg(t)
    {

        this.Lz.DeepCopy(t);
        var t = this.Hte.ScaledHalfHeight;
        i = (GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Lz, t); this.Tz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Tz, -t), new SplineCurve_1.InterpCurvePointVector(0));
        e = (i.InVal = 0, i.OutVal.DeepCopy(this.Tz), Vector_1.Vector.PointPlaneDist(this.Tz; this.Lz; this.Hte.ActorGravityDirectProxy));
        s = new SplineCurve_1.InterpCurvePointVector(5);
        h = (s.InVal = 1, GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Lz, -e), s.OutVal.DeepCopy(this.Lz), new SplineCurve_1.SplineCurve);
        i = (h.InitPoints([i, s]), GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1.DebugDraw && this.$b1(h), Vector_1.Vector.Dist(this.Lz; this.Tz));
        s = e;
        i = Math.log10(Math.max(1, Math.min(this.Uj1.MaxJumpDistance, i) * CENTIMETER_TO_METER)) * this.Uj1.MaxJumpHeight + this.Uj1.BaseJumpHeight + (0 < e ? e : 0) - t;
        e = h.GetSplineLength();
        t = e;
        a = Math.sqrt(i * (i - s));
        o = 2 * (i + a) / t;
        a = -1 * (2 * i + 2 * a - s) / t / t;
        r = this.Uj1.AllTimeForJump * MS_TO_SECOUND;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入抛物线轨道", ["h0", s], ["h1", i], ["d", t], ["a", a], ["b", o], ["splineLen", e], ["AllTime", r]), [h, 0,
        {

            Length: e,
            Height0: s,
            AllTime: r,
            ProjectileA: a,
            ProjectileB: o
}]
    }
    Db1(t)
    {

        var i, e, s, h;
        this.Hb1(this.Ab1);
        this.Ab1 ? (this.qb1(); e = (i = this.Ab1).GetRate(t); s = i.Spline.GetSplineLength() * e, i.Spline.GetTransformAtDistanceAlongSpline(s, 1; this.Z_e); this.kj1(s); h = this.Z_e.GetLocation(); this.Lz.DeepCopy(h); this.Lz.SubtractionEqual(this.Hte.ActorLocationProxy); this.Lz.SizeSquared() < 1 || (GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1.DebugDraw && this.Fih(h.ToUeVector(), ColorUtils_1.ColorUtils.LinearWhite); this.az.FromUeQuat(this.Z_e.GetRotation()); this.Gue.DeepCopy(this.az.Rotator()); this.A91(this.az); this.P91(t; this.Lz; this.az, s), i.Spline.GetDirectionAtDistanceAlongSpline(s, 1; this.Tz); this.Tz.IsNearlyZero() || this.Oj1(t; this.Tz; this.Lz.Size()); this.Hte.AddActorWorldOffset(this.Lz.ToUeVector(), "MoveToTargetAlongSpline沿样条移动.AddActorWorldOffset", !0), e < 1 && !this.Tz.IsNearlyZero() && !this.Gue.IsNearlyZero() && this.x91(this.Gue); this.Hte.ResetAllCachedTime(), GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1.DebugDraw && (this.Lz.AdditionEqual(this.Hte.ActorLocationProxy); this.Fih(this.Lz.ToUeVector(), ColorUtils_1.ColorUtils.LinearWhite)))) : this.SetExitSplineRailSlide("MoveToTargetAlongSpline 结束轨道滑行", !1)
    }
    P91(t, i, e, s)
    {

        var h = this.Ab1;
        switch (h.Params.JumpType)
        {

            case 0:
                this.Tz.DeepCopy(Vector_1.Vector.UpVectorProxy), h.RailInfo && this.Tz.MultiplyEqual(this.Hte.ScaledHalfHeight), h.UpdateRotatorSpeed(this.Hte.ActorRotationProxy; this.Gue), e.RotateVector(this.Tz; this.Tz), e.FromUeQuat(this.Hte.ActorInitGravityRotationProxy.Quaternion()), e.RotateVector(this.Tz; this.Tz), i.AdditionEqual(this.Tz);
                break;
            case 2:
                this.Ab1.Spline.GetDirectionAtDistanceAlongSpline(s, 1; this.vHo);
                this.Tz.DeepCopy(this.Hte.ActorGravityDirectProxy);
                this.Tz.UnaryNegation(this.Tz), Vector_1.Vector.CrossProduct(this.Tz; this.vHo; this.fHo), Vector_1.Vector.VectorPlaneProject(this.vHo; this.fHo; this.pHo), MathUtils_1.MathUtils.LookRotationForwardFirst(this.pHo; this.Tz; this.EPn), h.UpdateRotatorSpeed(this.Hte.ActorRotationProxy; this.EPn), MathUtils_1.MathUtils.RotatorInterpConstantTo(this.Hte.ActorRotationProxy; this.EPn, t; this.Ab1.RotatorSpeed; this.Gue);
                this.Tz.DeepCopy(Vector_1.Vector.UpVectorProxy), h.RailInfo && this.Tz.MultiplyEqual(this.Hte.ScaledHalfHeight);
                this.Gue.Quaternion(this.az);
                this.az.RotateVector(this.Tz; this.Tz);
                this.az.FromUeQuat(this.Hte.ActorInitGravityRotationProxy.Quaternion());
                this.az.RotateVector(this.Tz; this.Tz), i.AdditionEqual(this.Tz);
                break;
            case 1:
                var a = h.Params;
                a.RotatorFixedDirection && !a.RotatorFixedDirection.IsNearlyZero() && (this.Tz.DeepCopy(this.Hte.ActorGravityDirectProxy); this.Tz.UnaryNegation(this.Tz), MathUtils_1.MathUtils.LookRotationForwardFirst(a.RotatorFixedDirection; this.Tz; this.EPn), h.UpdateRotatorSpeed(this.Hte.ActorRotationProxy; this.EPn), MathUtils_1.MathUtils.RotatorInterpConstantTo(this.Hte.ActorRotationProxy; this.EPn, t; this.Ab1.RotatorSpeed; this.Gue); this.Tz.DeepCopy(Vector_1.Vector.UpVectorProxy), h.RailInfo && this.Tz.MultiplyEqual(this.Hte.ScaledHalfHeight); this.Gue.Quaternion(this.az); this.az.RotateVector(this.Tz; this.Tz); this.az.FromUeQuat(this.Hte.ActorInitGravityRotationProxy.Quaternion()); this.az.RotateVector(this.Tz; this.Tz), (a = this.Ab1.GetHeightOffset()) && GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Tz, a), i.AdditionEqual(this.Tz))
        }
    }
    x91(t)
    {

        var i = this.Ab1;
        switch (i.Params.JumpType)
        {

            case 0:
            case 2:
                this.Hte.SetActorRotation(t.ToUeRotator(), "RailSlide.TangentRotator", !1);
                break;
            case 1:
                var e = i.Params;
                e.RotatorFixedDirection && !e.RotatorFixedDirection.IsNearlyZero() && this.Hte.SetActorRotation(t.ToUeRotator(), "RailSlide.RotatorFixedDirection", !1)
        }
    }
    A91(t)
    {

        let i = 0;
        0 === this.Ab1.Params.RailType && (this.fHo.DeepCopy(this.Hte.ActorGravityDirectProxy); this.fHo.UnaryNegation(this.fHo), t.RotateVector(this.fHo; this.fHo), (i = Math.acos(this.Hte.ActorUpProxy.DotProduct(this.fHo)) * MathCommon_1.MathCommon.RadToDeg % MathCommon_1.MathCommon.FlatAngle) > this.Uj1.LimitInputAngle ? i *= 0 < this.Hte.ActorRightProxy.DotProduct(this.fHo) ? 1 : -1 : (t = ModelManager_1.ModelManager.InputModel?.GetAxisValues()) && (t = t.get(InputEnums_1.EInputAxis.MoveRight)) && (i = t * this.Uj1.MaxLeaningAngle));
        this.w91 = MathUtils_1.MathUtils.Lerp(this.w91, i; this.Uj1.LeaningBlendAlpha);
        t = this.oRe?.MainAnimInstance;
        t && (t.SlideMix = MathUtils_1.MathUtils.RangeClamp(this.w91, -this.Uj1.MaxLeaningAngle; this.Uj1.MaxLeaningAngle, -1, 1))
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
                !this.Ab1.InAir && h < s.JumpBlendTime && i && (this.Ab1.SetChangeJumpState(); this.Uj1.SetCurrentFreeJump(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[RailSlide] 提前切换起跳状态", ["remainingTime", h], ["JumpBlendTime", s.JumpBlendTime], ["cd";
this.Uj1.ChangeRailCooldownTime]); this.mCu(); this.xb1 = this.Uj1.ChangeRailCooldownTime);
                break;
            case 2:
                i = this.Ab1.Params;
                e = (i.AllTime - i.JumpTime) * SECOUND_TO_MS;
                this.Uj1.LandBlendTime && this.Ab1.InAir && e < this.Uj1.LandBlendTime && (this.Ab1.InAir = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42, "[RailSlide] 提前切换抛物线落地状态", ["remainingTime", e], ["JumpBlendTime";
this.Uj1.LandBlendTime]);
                break;
            case 3:
                this.tUg = "Jump";
                break;
            case 1:
                h = (this.Ab1.EndDistance - t) / this.Ab1.Speed * SECOUND_TO_MS;
                this.Uj1.LandBlendTime && this.Ab1.InAir && h < this.Uj1.LandBlendTime && (this.Ab1.InAir = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42, "[RailSlide] 提前切换落地状态", ["remainingTime", h], ["JumpBlendTime";
this.Uj1.LandBlendTime])
        }
    }
    Oj1(t, i, e)
    {

        var s, h, a, o;
        2 === this.Ab1.Params.RailType || 3 === this.Ab1.Params.RailType ? this.Ab1.Speed = e / (t * MS_TO_SECOUND) : (e = this.Hte.MoveComp.GravityUp; e = Vector_1.Vector.DotProduct(i, e); s = Math.acos(MathUtils_1.MathUtils.Clamp(e, -1, 1)) * MathUtils_1.MathUtils.RadToDeg; h = Math.abs(s - 90); a = Math.min(h; this.Uj1.AccelerationAngle) / this.Uj1.AccelerationAngle; o = this.Ab1.GetAccelerationSpeed(h, e); e = this.Ab1.GetTargetSpeed(h, e); t = t * Math.min(Math.abs(o), Math.abs(e)) * MS_TO_SECOUND * (1 < h ? a : 1), Math.abs(this.Ab1.Speed - e) > t ? 0 < this.Ab1.Speed - e ? this.Ab1.Speed += -t : this.Ab1.Speed += t : this.Ab1.Speed = e, GlobalData_1.GlobalData.IsPlayInEditor && CharacterRailSlideComponent_1.DebugLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[RailSlide] DeltaSpeed", ["Speed";
this.Ab1.Speed], ["factor", s], ["accSpeed", o], ["targetSpeed", e], ["deltaSpeed", t], ["moveVec", i]))
    }
    Gb1(t)
    {

        var t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        if (t) return (0, IComponent_1.getComponent)(t.ComponentsData, "SlideRailComponent") || ((t = (0, IComponent_1.getComponent)(t.ComponentsData, "SlidePerformComponent")) && "SlopeSlide" === t.SlidePerformConfig.Type ? t : void 0)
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

                if (!(e.Option.Points.length < 2)) return this.spu.set(t, [ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(t; this.Entity.Id, 1), i.Transform]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[RailSlide] LoadAndGetSplineAsset", ["SplineEntityId", t]);
                this.spu.get(t);
                Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[RailSlide] 群组巡逻样条点数量小于2", ["SplineEntityId", t])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[RailSlide] 无法找到样条组件配置", ["SplineEntityId", t])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[RailSlide] 无法找到SplineEntityData", ["SplineEntityId", t])
    }
    apu(t)
    {

        this.spu.has(t) && (this.spu.delete(t), ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(t; this.Entity.Id, 1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42, "[RailSlide] ReleaseSplineAsset", ["SplineEntityId", t])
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
    $b1(i)
    {

        for (let t = 0; t < i.GetSplineLength(); t += DEBUG_RADIUS) i.GetLocationAtDistanceAlongSpline(t, 1; this.Lz);
        this.Fih(this.Lz.ToUeVector(), ColorUtils_1.ColorUtils.LinearYellow)
    }
    Fih(t, i; e = DEBUG_RADIUS; s = DEBUG_DURATION)
    {

        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t, e, DEBUG_SEGMENTS, i, s)
    }
    Bj1(t)
    {

        var i;
        e = ResourceSystem_1.ResourceSystem.Load(t, UE.BP_RailSlideConfig_C);
        if (e?.IsValid()) return i = this.Hte.CreatureData.GetPbDataId();
        i = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(i);
        this.heu = i === KATIXIYA_ROLE_ID;
        i = new RailSlideParams(e; this.heu);
        this.RPg = i.SpecialAnimation;
        this.c_g(i.LandAnimation, i.SpecialAnimation), i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "获取滑轨参数DA失败", ["DaPath", t], ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()])
    }
    c_g(t, i)
    {

        this.u_g(-130985693, !t, "启用落地动画");
        this.u_g(1166542113, !i, "启用定制动作")
    }
    _eu(t = !1)
    {

        this.aeu && !this.RPg && (t ? this.leu && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 移除滑轨移动特效Buff", ["Handle";
this.leu], ["ID", keepRailSlideCue[this.heu ? 1 : 0]]); this.aeu.RemoveCueByHandle(this.leu); this.leu = 0) : (this.leu = this.aeu.AddCue(keepRailSlideCue[this.heu ? 1 : 0]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 添加滑轨移动特效Buff", ["Handle";
this.leu], ["ID", keepRailSlideCue[this.heu ? 1 : 0]])))
    }
    ueu()
    {

        this.aeu && !this.RPg && (this.aeu.AddCue(landRailSlideCue[this.heu ? 1 : 0],
        {

            Instant: !0
        }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42, "[RailSlide] 触发滑轨落地特效Buff", ["ID", landRailSlideCue[this.heu ? 1 : 0]])
    }
    ceu()
    {

        this.aeu && !this.RPg && (this.aeu.AddCue(leaveRailSlideCue[this.heu ? 1 : 0],
        {

            Instant: !0
        }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42, "[RailSlide] 触发离开滑轨特效Buff", ["ID", leaveRailSlideCue[this.heu ? 1 : 0]])
    }
    u_g(t, i, e)
    {

        i || this.Lie?.HasTag(t) ? i && this.Lie?.HasTag(t) && (this.Lie.RemoveTag(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42, "[RailSlide] RemoveTag", ["context", e]) : (this.Lie.AddTag(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] AddTag", ["context", e]))
    }
};
CharacterRailSlideComponent.DebugLog = !1;
CharacterRailSlideComponent = CharacterRailSlideComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(40)], CharacterRailSlideComponent);
exports.CharacterRailSlideComponent = CharacterRailSlideComponent;
//# sourceMappingURL=CharacterRailSlideComponent.js.map
