"use strict";
var CharacterSwimComponent_1;
__decorate = this && this.__decorate || function (t, i, s, e)
{
    var h;
    r = arguments.length;
    o = r < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, s, e);
    else
        for (var _ = t.length - 1; 0 <= _; _--)(h = t[_]) && (o = (r < 3 ? h(o) : 3 < r ? h(i, s, o) : h(i, s)) || o);
    return 3 < r && o && Object.defineProperty(i, s, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterSwimComponent = exports.CharacterSwimUtils = exports.DETECT_FAILED = exports.SWIMMING_DECELERATION = exports.SWIMMING_BUOYANCY = exports.LEAVE_SWIM_LESS_THAN_THIS_AIR = exports.LEAVE_SWIM_LESS_THAN_THIS = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TickProcessSystem_1 = require("../../../../../Core/Tick/TickProcessSystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
TickScoreController_1 = require("../../../../TickScore/TickScoreController");
GravityUtils_1 = require("../../../../Utils/GravityUtils");
PreloadConstants_1 = require("../../../../World/Controller/PreloadConstants");
CharacterNameDefines_1 = require("../CharacterNameDefines");
CharacterBuffIds_1 = require("./Abilities/CharacterBuffIds");
CharacterUnifiedStateTypes_1 = require("./Abilities/CharacterUnifiedStateTypes");
CustomMovementDefine_1 = require("./Move/CustomMovementDefine");
PROFILE_DETECT_WATER_DEPTH = "CharacterSwimComponent_DetectWaterDepth";
PROFILE_FLOOR = "CharacterSwimComponent_CheckHasArrivedFloorInSwimming";
MAX_LAST_TICK_OFFSET_SQUARE = 1e8;
MAX_BYTE = 255;
MAX_SPEED_INTO_WATER = 50;
ENTER_SWIM_BIGGER_THAN_THIS = .75;
CLIMB_CHECK_ENTER_WATER_RATE = (exports.LEAVE_SWIM_LESS_THAN_THIS = .7; exports.LEAVE_SWIM_LESS_THAN_THIS_AIR = .6, .8);
ONE_HUNDRED_TO_FIND_SURFACE = 100;
FIVE_HUNDRED_TO_FIND_SURFACE = 500;
TIME_CLEAR_ENTER_WATER = 500;
SWIMMING_FRICTION = (exports.SWIMMING_BUOYANCY = 1.4, .01);
SWIMMING_FRICTION_MIN_SPEED = 75;
SWIMMING_FRICTION_RATION = 1e4;
SWIMMING_MAX_DEPTH = 2;
SWIMMING_ACCELERATOR = 200;
EIGHTY = (exports.SWIMMING_DECELERATION = .06, 80);
COS_EIGHTY = .173;
MIN_DEPTH = -Number.MAX_SAFE_INTEGER;
waterAreaDetectExtent = new UE.VectorDouble(500, 500, 1e4);
WATER_BOTTOM_TOLERANCE = 50;
VEHICLE_ADDITIONAL_HEIGHT = 600;
VEHICLE_ADDITIONAL_DEPTH = 250;
exports.DETECT_FAILED = -1;
class CharacterSwimUtils
{}(exports.CharacterSwimUtils = CharacterSwimUtils).AfterTransformLocationOffset = new UE.Vector(EIGHTY, 0, 0);
CharacterSwimUtils.DebugColor1 = new UE.LinearColor(MAX_BYTE, MAX_BYTE, 0, 1);
CharacterSwimUtils.DebugColor2 = new UE.LinearColor(0, MAX_BYTE, 0, 1);
CharacterSwimUtils.DebugColor3 = new UE.LinearColor(MAX_BYTE, 0, 0, 1);
CharacterSwimUtils.DebugColor4 = new UE.LinearColor(0, MAX_BYTE, MAX_BYTE, 1);
let CharacterSwimComponent = CharacterSwimComponent_1 = class CharacterSwimComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.IsDebug = !1;
        this.uJr = new Set;
        this.vri = new Array;
        this.JNM = void 0;
        this.ZNM = 0;
        this.sWr = () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 58, "[游泳组件]设置游泳盒子保底入水检测");
            this.aWr = !0
        };
        this.hWr = (t, i) =>
        {
            this.Lie.RemoveTag(-104158548);
            this.EnterSwimFromAirBuffIndex && (this.Entity.GetComponent(193)?.RemoveBuffByHandle(this.EnterSwimFromAirBuffIndex, -1, "空中入水结束"); this.EnterSwimFromAirBuffIndex = 0);
            i === CharacterUnifiedStateTypes_1.ECharMoveState.FastSwim ? (this.MaxSpeed = this.Gce.MovementData.FaceDirection.Standing.FastSwimSpeed; this.lWr = !0; this._Wr()) : i === CharacterUnifiedStateTypes_1.ECharMoveState.NormalSwim ? (this.MaxSpeed = this.Gce.MovementData.FaceDirection.Standing.NormalSwimSpeed; this.lWr = !1; this._Wr()) : this.uWr()
        };
        this.cWr = (t, i) =>
        {
            t === CharacterUnifiedStateTypes_1.ECharPositionState.Water ? this.uWr() : i === CharacterUnifiedStateTypes_1.ECharPositionState.Water && this._Wr()
        };
        this.mWr = () =>
        {
            this._Wr()
        };
        this.Sri = (t, i) =>
        {
            i ? this.uJr.add(t) : this.uJr.delete(t);
            this.e3M()
        };
        this.Xrn = () =>
        {
            0 !== this.uJr.size && 0 === this.ZNM && (this.ZNM = TickProcessSystem_1.TickProcessSystem.RegisterOnceTickProcess(5, !0; this.t3M))
        };
        this.t3M = () =>
        {
            (this.ZNM = 0) !== this.uJr.size && this.i3M()
        };
        this.dWr = t =>
        {
            var i = ((1 - MathUtils_1.MathUtils.Clamp(this.Gce.Speed / SWIMMING_FRICTION_MIN_SPEED, 0, 1)) * SWIMMING_FRICTION_RATION + 1) * SWIMMING_FRICTION;
            s = GravityUtils_1.GravityUtils.GetAngleOffsetFromCurrentToInputAbs(this.Hte);
            e = this.SwimAcceleratorCurve.GetFloatValue(s) * SWIMMING_ACCELERATOR;
            s = (this.RotateSpeed = this.SwimRotationCurve.GetFloatValue(s); 1 === this.CWr ? 0 : exports.SWIMMING_BUOYANCY);
            this.Gce.CharacterMovement.KuroSwimming(t, !0; this.Depth, s, i; this.MaxSpeed; this.WaterSlope, e, exports.SWIMMING_DECELERATION)
        };
        this.fWr = void 0;
        this.yV_ = void 0;
        this.vWr = 0;
        this.MWr = void 0;
        this.EWr = 0;
        this.Depth = 0;
        this.RotateSpeed = 0;
        this.SwimAcceleratorCurve = void 0;
        this.SwimRotationCurve = void 0;
        this.SWr = void 0;
        this.yWr = void 0;
        this.IWr = void 0;
        this.TWr = 0;
        this.LWr = !1;
        this.WaterSlope = 0;
        this.MaxSpeed = 0;
        this.Hte = void 0;
        this.Lie = void 0;
        this.I5r = void 0;
        this.oRe = void 0;
        this.cBe = void 0;
        this.RWr = void 0;
        this.Gce = void 0;
        this.cz = void 0;
        this.fz = void 0;
        this.pz = void 0;
        this.UWr = void 0;
        this.AWr = void 0;
        this.PWr = void 0;
        this.SprintSwimOffset = 0;
        this.SprintSwimOffsetLerpSpeed = 0;
        this.mie = -0;
        this.xWr = void 0;
        this.wWr = 0;
        this.EnterSwimFromAirBuffIndex = 0;
        this.lWr = !1;
        this.CWr = 1;
        this.BWr = -0;
        this.Mao = void 0;
        this.InSwimTriggerCount = 0;
        this.IsRole = !1;
        this.ika = 0;
        this.rka = !1;
        this.WaterHeightAboveMe = 0;
        this.aWr = !1;
        this.rk_ = 0;
        this.Nkr = t =>
        {
            this.MWr.DeepCopy(this.Hte.ActorLocation)
        }
    }
    static get Dependencies()
    {
        return [3, 197, 229]
    }
    e3M()
    {
        0 < this.uJr.size ? (void 0 === this.JNM && (this.JNM = this.Disable("[CharacterSwimComponent]持有禁用Tag")); this.i3M()) : void 0 !== this.JNM && (this.Enable(this.JNM, "[CharacterSwimComponent]禁用Tag已移除"); this.JNM = void 0)
    }
    i3M()
    {
        var t = this.Gce?.CharacterMovement;
        6 === t?.MovementMode && t.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SWIM && (this.Hte?.Actor.KuroSetMovementMode(
        {
            Mode: 3,
            CustomMode: 0,
            Context: "[CharacterSwimComponent.LeaveSwimToFalling]"
        }); this.uWr())
    }
    get BuffIndex()
    {
        return this.wWr
    }
    set BuffIndex(t)
    {
        this.wWr !== t && (this.wWr = t, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharSwimStrengthChanged; this.wWr))
    }
    get WaterType()
    {
        return this.rk_
    }
    set WaterType(t)
    {
        this.rk_ !== t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "当前游泳WaterType改变:", ["EntityId";
this.Entity.Id], ["Actor";
this.Hte?.Actor?.GetName()], ["NewType", t], ["LastType";
this.rk_]); this.rk_ = t, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionWaterTypeChange, t))
    }
    bWr()
    {
        var t;
        this.Hte.IsBoss || (this.cBe.StopAllSkills("CharacterSwimComponent.EnterSwimmingState"); this.IsDebug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 58, "[游泳组件]触发入水,打断0组技能"));
        this.Gce.FallingIntoWater || (this.cz.DeepCopy(this.Gce.CharacterMovement.LastUpdateVelocity); t = GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.Hte; this.cz); t = MathUtils_1.MathUtils.Clamp(t, -MAX_SPEED_INTO_WATER, MAX_SPEED_INTO_WATER), GravityUtils_1.GravityUtils.SetZnInGravityForActor(this.Hte; this.cz, t); this.Gce.CharacterMovement.LastUpdateVelocity = this.cz.ToUeVectorOld(); this.Gce.SetForceSpeed(this.cz); this.IsDebug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 58, "[游泳组件]触发入水,入水速度过大，限制到", ["入水速度";
this.cz]));
        this.Hte?.Actor.KuroSetMovementMode(
        {
            Mode: 6,
            CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SWIM,
            Context: "[CharacterSwimComponent.EnterSwimmingState]"
        })
    }
    OnStart()
    {
        this.Depth = 0;
        this.MaxSpeed = 0;
        this.WaterSlope = 0;
        this.RotateSpeed = 0;
        this.lWr = !1;
        this.InSwimTriggerCount = 0;
        this.aWr = !1;
        this.qWr();
        this.BWr = 0;
        var t = this.Entity.GetComponent(0).GetEntityType();
        if (this.IsRole = t === Protocol_1.Aki.Protocol.kks.X4S; this.CWr = 0, !this.GWr()) return !1;
        if (!this.lUr()) return !1;
        if (!this.NWr()) return !1;
        this.ewr();
        this.uJr.clear();
        for (const s of CharacterSwimComponent_1.I2r)
        {
            this.Lie.HasTag(s) && this.uJr.add(s);
            var i = this.Lie.ListenForTagAddOrRemove(s; this.Sri);
            i && this.vri.push(i)
        }
        return this.e3M(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharMovementModeChanged; this.Xrn);
        this.IsRole && (EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.hWr), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged; this.cWr), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CustomMoveSwim; this.dWr), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit; this.Nkr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.sWr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportComplete; this.sWr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.sWr); this.Lie?.AddTagChangedListener(-290630940; this.mWr));
        this.Hte.Actor.Tags.Add(CharacterNameDefines_1.CharacterNameDefines.ENABLE_MOVE_TRIGGER_TAG), !0
    }
    ewr()
    {
        this.Mao = UE.NewObject(UE.TraceSphereElement.StaticClass());
        this.Mao.WorldContextObject = this.Hte.Actor;
        this.Mao.Radius = 1;
        this.Mao.bIgnoreSelf = !0;
        this.Mao.bIsSingle = !1;
        this.Mao.SetDrawDebugTrace(this.IsDebug ? 2 : 0);
        this.Mao.DrawTime = .1;
        this.Mao.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Water), TraceElementCommon_1.TraceElementCommon.SetTraceColor(this.Mao, CharacterSwimUtils.DebugColor3), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(this.Mao, CharacterSwimUtils.DebugColor4)
    }
    kWr()
    {
        this.Mao && (this.Mao.Dispose(); this.Mao = void 0)
    }
    oka()
    {
        if (this.Gce && !this.Gce.IsStandardGravity) this.rka = !0;
        this.ika = FIVE_HUNDRED_TO_FIND_SURFACE;
        this.WaterHeightAboveMe = 0;
        else if (CharacterSwimComponent_1.UseSwimTrigger) this.rka = 0 < this.InSwimTriggerCount;
        this.ika = FIVE_HUNDRED_TO_FIND_SURFACE;
        this.WaterHeightAboveMe = 0;
        else
        {
            var i;
            s = (0, puerts_1.$ref)(0);
            let t = !1;
            t = this.Hte.IsRoleAndCtrlByMe && this.I5r?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air ? (this.Hte.ActorVelocityProxy.Multiply(this.mie; this.cz); i = Math.min(0, GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.cz)); this.cz.DeepCopy(waterAreaDetectExtent), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.cz, i), UE.NavigationSystemV1.D_NavigationGetWaterSurface(this.Hte.Actor; this.Hte.ActorLocation; this.cz?.ToUeVector(), s; this.Hte.Actor, void 0; this.Hte.Actor.CapsuleComponent.CapsuleHalfHeight + WATER_BOTTOM_TOLERANCE)) : UE.NavigationSystemV1.D_NavigationGetWaterSurface(this.Hte.Actor; this.Hte.ActorLocation, waterAreaDetectExtent, s; this.Hte.Actor, void 0; this.Hte.Actor.CapsuleComponent.CapsuleHalfHeight + WATER_BOTTOM_TOLERANCE), (this.rka = t) ? (i = (0, puerts_1.$unref)(s); this.WaterHeightAboveMe = i - this.Hte.FloorLocation.Z; this.ika = i - this.Hte.ActorLocationProxy.Z + ONE_HUNDRED_TO_FIND_SURFACE) : this.Lie?.HasTag(1532769488) ? (this.ika = FIVE_HUNDRED_TO_FIND_SURFACE; this.rka = !0) : this.ika = 0
        }
    }
    uDn()
    {
        return this.rka
    }
    OnTick(t)
    {
        this.FWr();
        this.Hte.IsAutonomousProxy && (this.Lie.HasTag(464607714) || this.Lie.HasTag(-1523054094) ? this.Entity.Id === ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Id && (this.fWr.DeepCopy(this.Hte.ActorLocation); this.oRe && GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.fWr; this.oRe.IkMeshOffset); this.yV_.DeepCopy(GravityUtils_1.GravityUtils.GetGravityUpForActor(this.Hte)); this.jWr(!0); this.MWr.DeepCopy(this.Hte.ActorLocation)) : (this.oka(); this.IsRole ? 6 === this.Gce.CharacterMovement.MovementMode && this.Gce.CharacterMovement.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SWIM || this.uDn() || this.aWr ? (this.mie = t * MathUtils_1.MathUtils.MillisecondToSecond; this.fWr.DeepCopy(this.Hte.ActorLocation); this.oRe && GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.fWr; this.oRe.IkMeshOffset); this.yV_.DeepCopy(GravityUtils_1.GravityUtils.GetGravityUpForActor(this.Hte)), Vector_1.Vector.DistSquared(this.MWr; this.fWr) > MAX_LAST_TICK_OFFSET_SQUARE && (this.IsDebug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 58, "[游泳组件]与上一帧位置差巨大,重新设置这一帧位置", ["LastTickLocation";
this.MWr], ["PlayerLocation";
this.fWr]); this.MWr.DeepCopy(this.Hte.ActorLocation)); this.VWr(this.HWr()) ? (this.Depth = 1; this.MWr.DeepCopy(this.Hte.ActorLocation)) : (this.jWr(); this.WWr(this.mie); this.EWr = this.KWr(); this.QWr(); this.MWr.DeepCopy(this.Hte.ActorLocation); this.aWr = !1)) : (this.Gce.FallingIntoWater && Time_1.Time.Now > this.BWr && (this.Gce.FallingIntoWater = !1; this.Lie.RemoveTag(-104158548); this.EnterSwimFromAirBuffIndex) && (this.Entity.GetComponent(193)?.RemoveBuffByHandle(this.EnterSwimFromAirBuffIndex, -1, "空中入水结束"); this.EnterSwimFromAirBuffIndex = 0); this.MWr.DeepCopy(this.Hte.ActorLocation)) : (this.uDn() ? this.Hte?.ActorLocationProxy.Equals(this.Hte.LastActorLocation) || TickScoreController_1.TickScoreController.SwimTickScore.AddScore(this) : 6 === this.Gce.CharacterMovement.MovementMode && this.Gce.CharacterMovement.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SWIM && this.Hte?.Actor.KuroSetMovementMode(
        {
            Mode: 3,
            CustomMode: 0,
            Context: "[CharacterSwimComponent.OnTick]"
        }), Vector_1.Vector.VectorCopy(this.Hte.ActorLocation; this.MWr))))
    }
    ScoreUpdate()
    {
        this.Active && this.Hte && (Vector_1.Vector.VectorCopy(this.Hte.ActorLocation; this.fWr); this.XWr())
    }
    OnEnd()
    {
        this.$Wr();
        this.kWr(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharMovementModeChanged; this.Xrn), 0 !== this.ZNM && (TickProcessSystem_1.TickProcessSystem.UnregisterTickProcess(this.ZNM); this.ZNM = 0);
        for (const t of this.vri) t.EndTask();
        return this.vri.length = 0;
        this.uJr.clear(), void 0 !== this.JNM && (this.Enable(this.JNM, "[CharacterSwimComponent]组件结束"); this.JNM = void 0);
        this.IsRole && (EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.hWr), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged; this.cWr), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CustomMoveSwim; this.dWr), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit; this.Nkr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.sWr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete; this.sWr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.sWr)), !0
    }
    OnEnable()
    {
        this.Hte && this.MWr && this.MWr.DeepCopy(this.Hte.ActorLocation)
    }
    qWr()
    {
        this.UWr = Vector_1.Vector.Create(0, 0, 0);
        this.AWr = Vector_1.Vector.Create(0, 0, 0);
        this.cz = Vector_1.Vector.Create(0, 0, 0);
        this.fz = Vector_1.Vector.Create(0, 0, 0);
        this.pz = Vector_1.Vector.Create(0, 0, 0);
        this.xWr = Vector_1.Vector.Create(0, 0, 0);
        this.MWr = Vector_1.Vector.Create(0, 0, 0);
        this.fWr = Vector_1.Vector.Create(0, 0, 0);
        this.yV_ = Vector_1.Vector.Create(0, 0, 1);
        this.SWr = Vector_1.Vector.Create(0, 0, MIN_DEPTH);
        this.yWr = Vector_1.Vector.Create(0, 0, MIN_DEPTH);
        this.IWr = Vector_1.Vector.Create(0, 0, 0)
    }
    $Wr()
    {
        this.cz = void 0;
        this.fz = void 0;
        this.pz = void 0;
        this.UWr = void 0;
        this.AWr = void 0;
        this.xWr = void 0;
        this.MWr = void 0;
        this.fWr = void 0;
        this.yV_ = void 0;
        this.SWr = void 0;
        this.yWr = void 0;
        this.IWr = void 0
    }
    GWr()
    {
        this.Hte = this.Entity.GetComponent(3);
        var t = this.Hte.ActorLocationProxy;
        t = (Vector_1.Vector.VectorCopy(t; this.fWr); this.Entity.GetComponent(229));
        if (!t?.Valid) return !1;
        this.Lie = t;
        this.I5r = this.Entity.GetComponent(194);
        this.oRe = this.Entity.GetComponent(196);
        this.cBe = this.Entity.GetComponent(46);
        this.RWr = this.Entity.GetComponent(38);
        t = this.Entity.GetComponent(197);
        return !!t?.Valid && (this.Gce = t; this.vWr = this.Hte.HalfHeight, Vector_1.Vector.VectorCopy(this.Hte.ActorLocationProxy; this.MWr), !0)
    }
    lUr()
    {
        return !this.IsRole || (this.PWr = ConfigManager_1.ConfigManager.SwimConfig.GetSwimConfigByRoleBodyId(this.Hte.CreatureData.GetRoleConfig().RoleBody), !!this.PWr && (this.SprintSwimOffset = 0; this.SprintSwimOffsetLerpSpeed = this.PWr.SprintZOffsetSpeed, !0))
    }
    NWr()
    {
        return !(this.IsRole && (this.SwimAcceleratorCurve = ResourceSystem_1.ResourceSystem.GetLoadedAsset(PreloadConstants_1.SWIM_ACCELERATOR_CURVE_PATH, UE.CurveFloat); this.SwimRotationCurve = ResourceSystem_1.ResourceSystem.GetLoadedAsset(PreloadConstants_1.SWIM_ROTATOR_CURVE_PATH, UE.CurveFloat), !this.SwimAcceleratorCurve || !this.SwimRotationCurve)) || (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 58, "游泳配置曲线加载失败，曲线为/Game/Aki/Character/Role/Common/Data/Curves/CT_SwimAcceleratorStrength.CT_SwimAcceleratorStrength或者/Game/Aki/Character/Role/Common/Data/Curves/CT_SwimRotateSpeed.CT_SwimRotateSpeed"), !1)
    }
    KWr()
    {
        var t;
        return this.Gce.HasSwimmingBlock ? (t = (0, puerts_1.$ref)(void 0); this.Gce.CharacterMovement.D_K2_FindFloor(this.fWr.ToUeVector(), t); t = (0, puerts_1.$unref)(t); this.Gce?.CharacterMovement?.IsWalkable(t.HitResult) ? 1 : 2) : 0
    }
    jWr(t = !1)
    {
        var i, s;
        (this.Lie.HasTag(855966206) || t) && (t = this.Lie.HasTag(401464757) ? VEHICLE_ADDITIONAL_HEIGHT : 0; s = this.Lie.HasTag(401464757) ? VEHICLE_ADDITIONAL_DEPTH : 0; i = this.cz; this.yV_.Multiply(2 * this.vWr + t, i); t = this.UWr; this.fWr.Addition(i, t); this.yV_.Multiply(this.vWr + s, i); s = this.AWr; this.fWr.Subtraction(i, s); this.Depth = this.YWr(t, s); this.LWr = this.Mao.HitResult.bBlockingHit; this.JWr(this.IWr))
    }
    zWr(i)
    {
        let s = !1;
        e = !1;
        h = (this.yWr.Reset(); this.IWr.Reset(); this.SWr.Reset(), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.yWr, MIN_DEPTH), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.SWr, MIN_DEPTH), MIN_DEPTH);
        r = MIN_DEPTH;
        var o = i.GetHitCount();
        for (let t = 0; t < o;
            ++t)
        {
            var _ = i.Actors.Get(t);
            _?.IsValid() && (UE.KuroCollisionLibrary.ActorHasTag(_, CharacterSwimComponent_1.ZWr, i.ItemArray.Get(t)) ? (e = !0, TraceElementCommon_1.TraceElementCommon.GetImpactPoint(i, t; this.cz), (_ = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.cz)) > r && (r = _; this.SWr.DeepCopy(this.cz))) : (s = !0, TraceElementCommon_1.TraceElementCommon.GetImpactPoint(i, t; this.cz), (_ = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.cz)) > h && (h = _, TraceElementCommon_1.TraceElementCommon.GetImpactNormal(i, t; this.IWr); this.yWr.DeepCopy(this.cz); this.TWr = i.TimeArray.Get(t))))
        }
        return !e && s && this.SWr.DeepCopy(this.yWr), s
    }
    HWr()
    {
        return this.Gce.FallingIntoWater || this.Lie.HasTag(40422668) ? 1 : this.Lie.HasTag(504239013) ? 2 : this.Lie.HasTag(-1898186757) ? 3 : 0
    }
    eKr(t, i; s = this.Hte.ScaledRadius)
    {
        var e = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
        e.WorldContextObject = this.Hte.Actor;
        e.Radius = s, TraceElementCommon_1.TraceElementCommon.SetStartLocation(e, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(e, i), e.ActorsToIgnore.Empty();
        for (const h of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) e.ActorsToIgnore.Add(h);
        return TraceElementCommon_1.TraceElementCommon.ShapeTrace(this.Hte.Actor.CapsuleComponent, e, PROFILE_FLOOR, PROFILE_FLOOR)
    }
    tKr(t, i)
    {
        TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.Mao, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.Mao, i);
        let s = TraceElementCommon_1.TraceElementCommon.SphereTrace(this.Mao, PROFILE_DETECT_WATER_DEPTH);
        return s = s && this.zWr(this.Mao.HitResult);
        this.Mao.HitResult.bBlockingHit && this.ok_(), s && this.Mao.HitResult.bBlockingHit
    }
    ok_()
    {
        var s = this.Mao.HitResult.PhysMaterials;
        t = this.Mao.HitResult.GetHitCount();
        for (let i = 0; i < t;
            ++i)
        {
            var e = this.Mao.HitResult.Components.Get(i);
            let t = void 0;
            if (t = (t = e instanceof UE.LandscapeHeightfieldCollisionComponent ? s.Get(i) : UE.KuroCollisionLibrary.GetBodyInstance(this.Mao.HitResult, i).PhysMaterialOverride) || UE.KuroRenderingRuntimeBPPluginBPLibrary.GetComponentPhysicalMaterial(e))
            {
                switch (t.GetName())
                {
                    case "CloudSeaLand":
                        this.WaterType = 1;
                        break;
                    case "GoldWater":
                        this.WaterType = 2;
                        break;
                    default:
                        this.WaterType = 0
                }
                return
            }
        }
    }
    XWr()
    {
        var t = this.UWr;
        i = this.AWr;
        if (this.Lie.HasTag(855966206) && this.Lie.HasTag(-1714966381)) t.DeepCopy(this.fWr), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, t, (1 - ENTER_SWIM_BIGGER_THAN_THIS) * this.vWr * 2), i.DeepCopy(this.fWr), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, i; this.ika);
        this.tKr(t, i) ? this.Depth = SWIMMING_MAX_DEPTH : (this.Hte?.Actor.KuroSetMovementMode(
        {
            Mode: 3,
            CustomMode: 0,
            Context: "[CharacterSwimComponent.SimpleCheckInWater]"
        }); this.Depth = 0);
        else if (t.DeepCopy(this.MWr), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, t, 2 * this.vWr), i.DeepCopy(this.fWr), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, i, -this.vWr); this.Depth = this.YWr(t, i); this.Depth > ENTER_SWIM_BIGGER_THAN_THIS) return this.bWr(), !0;
        return !1
    }
    iKr(t, i)
    {
        var s = this.pz;
        t = (s.FromUeVector(t), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, s, i); this.xWr.DeepCopy(s); this.Hte.SetActorLocation(this.xWr.ToUeVector(), "游泳.游泳入水播放位置设置", !0); this.Hte?.Actor.KuroSetMovementMode(
        {
            Mode: 3,
            Context: "[CharacterSwimComponent.SetDetectFallIntoWaterPosition]"
        }); this.cz);
        t.Reset();
        this.Gce.SetForceSpeed(t);
        this.IsDebug && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 58, "[游泳组件]游泳触发入水机制,游泳入水设置位置", ["坐标：";
this.xWr], ["强制速度：", t]); this.oKr(CharacterSwimUtils.DebugColor1))
    }
    DetectEnterWaterFromAir()
    {
        if (!(0 < GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.Hte.ActorVelocityProxy) || this.Gce.FallingIntoWater))
        {
            var i = this.cz;
            s = this.fz;
            s = (s.DeepCopy(this.Hte.ActorVelocityProxy), s.Multiply(this.mie, s), s.Addition(this.fWr, i); this.eKr(this.fWr, i));
            if (!s)
            {
                let t = this.tKr(this.fWr, i);
                var e = this.vWr;
                if (!t)
                {
                    var h = this.fz;
                    if (h.FromUeVector(i), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, h, -e); s = this.eKr(i, h)) return;
                    t = this.tKr(i, h)
                }
                t && (this.JWr(this.IWr), !this.rKr(this.IWr) || ((s = this.UWr).DeepCopy(this.yWr), (i = this.AWr).FromUeVector(s), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, i, -this.vWr * ENTER_SWIM_BIGGER_THAN_THIS * 2); this.eKr(s, i)) || (this.cBe.StopAllSkills("CharacterSwimComponent.DetectEnterWaterFromAir"); this.iKr(s, e); this.Lie.AddTag(-104158548), (h = this.Entity.GetComponent(193)) && (this.EnterSwimFromAirBuffIndex = h.AddBuffLocal(CharacterBuffIds_1.buffId.FallImmune,
                {
                    InstigatorId: this.Hte.CreatureData.GetCreatureDataId(),
                    Duration: 1,
                    Reason: "空中入水"
                })); this.Gce.FallingIntoWater = !0; this.BWr = Time_1.Time.Now + TIME_CLEAR_ENTER_WATER))
            }
        }
    }
    JWr(t)
    {
        var i = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, t);
        i < 0 && GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, t, 2 * -i)
    }
    nKr(t, i, s)
    {
        return t.Subtraction(i; this.cz), !(GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.cz) < 0 || 0 === this.YWr(t, i) || GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.yWr) < s || (this.JWr(this.IWr), !this.rKr(this.IWr)))
    }
    sKr()
    {
        this.Gce.FallingIntoWater || this.DetectEnterWaterFromAir();
        var t = this.UWr;
        i = this.AWr;
        return t.DeepCopy(this.fWr), GravityUtils_1.GravityUtils.SetZnInGravityForActor(this.Hte, t, GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.MWr) + this.vWr), i.DeepCopy(this.fWr), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, i, -this.vWr), !!this.nKr(t, i, GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.fWr)) && (GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, i, -this.vWr * ENTER_SWIM_BIGGER_THAN_THIS * 2), !this.eKr(t, i, 1)) && (this.bWr(); this.fWr.Subtraction(this.yWr; this.cz), GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.cz) < -this.vWr && this.Hte.SetActorLocation(this.yWr.ToUeVector(), "游泳.入水位置修正", !0); this.IsDebug && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 58, "[游泳组件]触发空中入水"); this.oKr(CharacterSwimUtils.DebugColor2)), !0)
    }
    aKr()
    {
        var t = this.UWr;
        i = this.AWr;
        return t.DeepCopy(this.fWr), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, t; this.vWr), i.DeepCopy(this.fWr), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, i, -this.vWr), !!this.nKr(t, i, GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.fWr) + (1 - ENTER_SWIM_BIGGER_THAN_THIS) * this.vWr * 2) && (this.bWr(); this.IsDebug && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 58, "[游泳组件]触发地面入水"); this.oKr(CharacterSwimUtils.DebugColor2)), !0)
    }
    lKr()
    {
        var t;
        return 3 !== this.RWr.GetTsClimbState().攀爬状态 && ((t = this.cz).DeepCopy(this.yV_), t.Multiply(this.vWr, t); this.MWr.Addition(t; this.UWr); this.fWr.Subtraction(t; this.AWr), !!this.nKr(this.UWr; this.AWr, GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.fWr) + CLIMB_CHECK_ENTER_WATER_RATE * this.vWr)) && !this.eKr(this.UWr; this.AWr, 1) && (this.bWr(); this.IsDebug && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 58, "[游泳组件]触发攀爬入水"); this.oKr(CharacterSwimUtils.DebugColor2)), !0)
    }
    CheckUpWaterSurface()
    {
        var t = this.UWr;
        i = (this.yV_.Multiply(this.ika, t), t.Addition(this.fWr, t); this.AWr);
        t = (this.yV_.Multiply(this.vWr, i), i.Addition(this.fWr, i); this.nKr(t, i, GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, i)));
        if (t && this.eKr(i; this.yWr))
        {
            var i = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
            i = (TraceElementCommon_1.TraceElementCommon.GetImpactPoint(i.HitResult, 0; this.cz), GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.cz));
            s = (TraceElementCommon_1.TraceElementCommon.GetImpactPoint(this.Mao.HitResult, 0; this.cz), GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.cz));
            if (i < s) return this.FWr(), !1
        }
        return t
    }
    uKr()
    {
        var t = this.CheckUpWaterSurface();
        return t && (this.bWr(); this.IsDebug) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 58, "[游泳组件]触发保底的向上探测入水"); this.oKr(CharacterSwimUtils.DebugColor2)), t
    }
    VWr(t)
    {
        this.Gce.FallingIntoWater && Time_1.Time.Now > this.BWr && (this.Gce.FallingIntoWater = !1; this.Lie.RemoveTag(-104158548); this.EnterSwimFromAirBuffIndex) && (this.Entity.GetComponent(193)?.RemoveBuffByHandle(this.EnterSwimFromAirBuffIndex, -1, "空中入水结束"); this.EnterSwimFromAirBuffIndex = 0);
        let i = !1;
        switch (t)
        {
            case 0:
                i = !1;
                break;
            case 1:
                i = this.sKr();
                break;
            case 2:
                i = this.lKr();
                break;
            case 3:
                i = this.aKr()
        }
        return i = 0 !== t ? i || this.uKr() : i
    }
    WWr(t)
    {
        var i;
        6 === this.Gce.CharacterMovement.MovementMode && this.Gce.CharacterMovement.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SWIM && (i = this.Lie.HasTag(388142570); this.SprintSwimOffset = i ? this.PWr.SprintZOffsetRate * this.Hte.Radius : 0; this.Gce.FallingIntoWater = !1)
    }
    rKr(t)
    {
        return MathUtils_1.MathUtils.DotProduct(t; this.Gce.GravityUp) > COS_EIGHTY
    }
    uWr()
    {
        this.BuffIndex = 0;
        this.SprintSwimOffset = 0
    }
    QWr()
    {
        this.Lie.HasTag(855966206) && (this.LWr && !this.rKr(this.IWr) ? (this.Hte?.Actor.KuroSetMovementMode(
        {
            Mode: 3,
            CustomMode: 0,
            Context: "[CharacterSwimComponent.CheckSwimState] 1"
        }); this.IsDebug && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 58, "[游泳组件]触发水面角度不够游泳支持触发出水", ["水面法线:";
this.IWr]); this.oKr(CharacterSwimUtils.DebugColor3))) : this.LWr || this.Gce.FallingIntoWater ? this.Depth <= exports.LEAVE_SWIM_LESS_THAN_THIS && (1 === this.EWr ? (this.Hte?.Actor.KuroSetMovementMode(
        {
            Mode: 1,
            CustomMode: 0,
            Context: "[CharacterSwimComponent.CheckSwimState] 3"
        }); this.IsDebug && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 58, "[游泳组件]触发碰撞并且游泳深度不够触发出水", ["当前深度:";
this.Depth], ["出水深度:", exports.LEAVE_SWIM_LESS_THAN_THIS]); this.oKr(CharacterSwimUtils.DebugColor3))) : 2 === this.EWr && this.Hte?.SetActorLocation(this.Hte.LastActorLocation.ToUeVector(), "SwimOff", !1)) : this.CheckUpWaterSurface() ? this.Depth = SWIMMING_MAX_DEPTH : (this.Hte?.Actor.KuroSetMovementMode(
        {
            Mode: 1,
            CustomMode: 0,
            Context: "[CharacterSwimComponent.CheckSwimState] 2"
        }); this.uWr(); this.IsDebug && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 58, "[游泳组件]游泳向上探测出水未有水面触发出水"); this.oKr(CharacterSwimUtils.DebugColor3))))
    }
    CheckCanEnterClimbFromSwim()
    {
        return !this.Lie.HasTag(855966206) || this.Depth <= CLIMB_CHECK_ENTER_WATER_RATE
    }
    YWr(t, i)
    {
        return this.tKr(t, i) ? (this.IsDebug && this.cKr(this.yWr.ToUeVector(), CharacterSwimUtils.DebugColor2), t.Subtraction(i; this.pz), GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.pz) * (1 - this.TWr) / (2 * this.vWr)) : 0
    }
    DetectImmersionDepth(e; h = !0)
    {
        if (!this.Hte || this.vWr <= 0 || e <= 0) return exports.DETECT_FAILED;
        var r = this.AWr;
        if (r.DeepCopy(this.Hte.ActorLocation), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, r, -this.vWr), h)
        {
            h = UE.NavigationSystemV1.GetNavigationSystem(this.Hte.Actor);
            if (!h) return exports.DETECT_FAILED;
            var o = (0, puerts_1.$ref)(0);
            _ = (0, puerts_1.$ref)(0);
            let t = 0;
            i = !1;
            s = h.GetWaterDepthAtLocation(r.ToUeVectorOld(), o, _);
            s ? t = (0, puerts_1.$unref)(o) : ((a = this.UWr).DeepCopy(this.Hte.ActorLocationProxy), (s = h.GetWaterDepthAtLocation(a.ToUeVectorOld(), o, _)) && (i = !0; t = (0, puerts_1.$unref)(o) + this.vWr));
            const n = s ? t / (2 * this.vWr) : exports.DETECT_FAILED;
            return this.IsDebug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[游泳组件]DetectImmersionDepth 导航查询", ["是否查到水：", s], ["查询基准：", i ? "胶囊中心(脚底未命中)" : "脚底"], ["脚底基准浸没高度：", t], ["总水深：", (0, puerts_1.$unref)(_)], ["归一化结果：", n], ["最大探测深度：", e]), n
        }
        var h = this.UWr;
        a = (h.DeepCopy(r), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, h, e * this.vWr * 2); this.YWr(h, r));
        o = this.Mao.HitResult.bBlockingHit;
        const n = o ? a : exports.DETECT_FAILED;
        return this.IsDebug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[游泳组件]DetectImmersionDepth 碰撞探测", ["是否命中水面：", o], ["探测浸没深度：", a], ["归一化结果：", n], ["最大探测深度：", e]), n
    }
    DetectGroundDepth(t; i = !0)
    {
        if (!this.Hte || this.vWr <= 0 || t <= 0) return exports.DETECT_FAILED;
        var s = this.Hte.ScaledRadius;
        e = 2 * this.vWr;
        h = this.UWr;
        r = (h.DeepCopy(this.Hte.ActorLocation), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, h, -(this.vWr - s)), GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, h) - s);
        if (i)
        {
            i = UE.NavigationSystemV1.GetNavigationSystem(this.Hte.Actor);
            if (!i) return t;
            var o = this.AWr;
            _ = (o.DeepCopy(this.Hte.ActorLocationProxy), (0, puerts_1.$ref)(void 0));
            a = (0, puerts_1.$ref)(void 0);
            i = i.GetWaterRegionInfoBelowLocation(o.ToUeVectorOld(), _, a, t * e + this.vWr);
            o = (0, puerts_1.$unref)(a);
            const C = i && o ? (r - o.Z) / e : t;
            return this.IsDebug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[游泳组件]DetectGroundDepth 导航查询", ["是否查到水域：", i], ["水底Z：", o ? o.Z : "undefined"], ["脚底Z：", r], ["归一化结果：", C], ["最大探测比例：", t]), C
        }
        _ = this.AWr;
        if (_.DeepCopy(h), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, _, -t * e), !this.eKr(h, _, s)) return this.IsDebug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[游泳组件]DetectGroundDepth 碰撞探测", ["是否命中地面：", !1], ["脚底Z：", r], ["归一化结果：", t], ["最大探测比例：", t]), t;
        var n = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace().HitResult;
        m = n.GetHitCount();
        let v = Number.NEGATIVE_INFINITY;
        for (let t = 0; t < m;
            ++t)
        {
            TraceElementCommon_1.TraceElementCommon.GetImpactPoint(n, t; this.cz);
            var E = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.cz);
            E > v && (v = E)
        }
        a = v !== Number.NEGATIVE_INFINITY;
        const C = a ? (r - v) / e : t;
        return this.IsDebug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[游泳组件]DetectGroundDepth 碰撞探测", ["是否命中地面：", a], ["命中数量：", m], ["地面Z：", a ? v : "undefined"], ["脚底Z：", r], ["归一化结果：", C], ["最大探测比例：", t]), C
    }
    DetectWaterToGroundHeight(t; i = !0)
    {
        var s, e;
        return !this.Hte || this.vWr <= 0 || t <= 0 ? exports.DETECT_FAILED : (s = this.DetectImmersionDepth(t, i); i = this.DetectGroundDepth(t, i); e = s < 0 ? exports.DETECT_FAILED : s + i; this.IsDebug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "[游泳组件]DetectWaterToGroundHeight", ["浸没深度：", s], ["地面深度：", i], ["归一化结果：", e], ["最大探测比例：", t]), e)
    }
    _Wr()
    {
        var t;
        this.I5r?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Water && this.Lie.HasTag(-290630940) ? (t = this.Gce.HasMoveInput; t = ConfigManager_1.ConfigManager.SwimConfig.GetSwimBuffId(t; this.lWr); this.BuffIndex = t) : this.BuffIndex = 0
    }
    FWr()
    {
        this.yWr && this.yWr.Reset();
        this.IWr && (this.IWr.Reset(), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.IWr, MIN_DEPTH));
        this.SWr && (this.SWr.Reset(), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.SWr, MIN_DEPTH))
    }
    GetWaterLocation()
    {
        return this.SWr.ToUeVector()
    }
    GetSwimLocation()
    {
        return this.yWr.ToUeVector()
    }
    GetWaterVolume()
    {
        return this.LWr
    }
    SetEnterWaterState(t)
    {
        this.CWr = t ? 1 : 0
    }
    GetAboveFootWaterSurfaceInfo()
    {
        var t, i, s, e;
        if (this.Hte?.SkeletalMesh && (this.uDn() && !(this.Depth <= 0) && this.IWr && this.Depth !== SWIMMING_MAX_DEPTH)) return t = this.Depth * this.vWr * 2;
        this.JWr(this.IWr);
        i = Vector_1.Vector.Create(this.IWr), (s = Vector_1.Vector.Create()).FromUeVector(this.Hte.SkeletalMesh.D_K2_GetComponentLocation());
        e = Vector_1.Vector.Create(this.Hte.ActorVelocityProxy),
        {
            Depth: this.Depth,
            WaterHeight: t,
            SurfaceNormal: i,
            Velocity: e,
            Location: s
        }
    }
    oKr(t)
    {
        UE.KismetSystemLibrary.D_DrawDebugCapsule(this.Hte.Actor; this.Hte.Actor.D_K2_GetActorLocation(); this.Hte.Actor.CapsuleComponent.CapsuleHalfHeight; this.Hte.Actor.CapsuleComponent.CapsuleRadius; this.Hte.Actor.K2_GetActorRotation(), t, 5, 2)
    }
    cKr(t, i)
    {
        UE.KismetSystemLibrary.D_DrawDebugSphere(this.Hte.Actor, t; this.Hte.Actor.CapsuleComponent.CapsuleHalfHeight, 12, i, 0, 1)
    }
    SetDebug(t)
    {
        this.IsDebug = t;
        this.Mao.SetDrawDebugTrace(this.IsDebug ? 2 : 0)
    }
    LogSwimTriggerCount()
    {
        this.IsDebug && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 58, "[游泳组件] 当前进入游泳盒子数量:", ["actor";
this.Hte?.Actor?.GetName()], ["count";
this.InSwimTriggerCount])
    }
};
CharacterSwimComponent.ZWr = new UE.FName("Water_No_Swim");
CharacterSwimComponent.UseSwimTrigger = !1;
CharacterSwimComponent.I2r = [-1580467527];
CharacterSwimComponent = CharacterSwimComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(86)], CharacterSwimComponent);
exports.CharacterSwimComponent = CharacterSwimComponent;
//# sourceMappingURL=CharacterSwimComponent.js.map
