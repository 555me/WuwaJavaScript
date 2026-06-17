"use strict";
var RoleSceneInteractComponent_1;
__decorate = this && this.__decorate || function (t, e, i, o)
{

    var n;
    s = arguments.length;
    r = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(n = t[h]) && (r = (s < 3 ? n(r) : 3 < s ? n(e, i, r) : n(e, i)) || r);
    return 3 < s && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleSceneInteractComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Net_1 = require("../../../../../Core/Net/Net");
Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Transform_1 = require("../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon");
CameraController_1 = require("../../../../Camera/CameraController");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
Global_1 = require("../../../../Global");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
RoleSceneInteractController_1 = require("../../../../Module/CombatMessage/RoleSceneInteractController");
SceneTeamController_1 = require("../../../../Module/SceneTeam/SceneTeamController");
PortalUtils_1 = require("../../../../Utils/PortalUtils");
FixHookClientLevelEventExecutor_1 = require("../../Common/Component/Explore/FixHookClientLevelEventExecutor");
GrapplingHookPointDefine_1 = require("../../Custom/Components/Define/GrapplingHookPointDefine");
GrapplingHookPointComponent_1 = require("../../Custom/Components/GrapplingHookPointComponent");
notSendHookLockPointSkillIds = new Set([200004, 200006]);
TRACE_TAG_NAME = "RoleSceneInteract";
PROFILE_KEY = "RoleSceneInteractComponent_FindBestTarget";
MIN_DIST = 500;
MIN_DIST_SQUARED = MIN_DIST * MIN_DIST;
MIN_LEFT_RIGHT = .4142;
MIN_UP_DOWN = .38;
MIN_LEFT_RIGHT_SCALE = .33;
MIN_UP_DOWN_SCALE = .28;
LEFT_RIGHT_SCALE = MIN_UP_DOWN / MIN_LEFT_RIGHT;
DEFAULT_MIN_LENGTH = 1 / 0;
HOOK_VISION_ID = 1001;
SPHERE_TRACE_RADIUS = 5;
DEFAULT_GAZE_IN_DIST = 400;
DEFAULT_GAZE_HEIGHT = 3e3;
DEFAULT_GAZE_RADIUS = 3e3;
class HookPointInfo
{

    constructor(t; e = 0; i = !0)
    {

        this.Point = t;
        this.PortalPairId = e;
        this.PortalA2B = i
    }
}
class HookPointUtils
{

    static HookPointEqual(t, e)
    {

        return t.Point === e.Point && t.PortalPairId === e.PortalPairId && t.PortalA2B === e.PortalA2B
    }
    static HookPointSetAdd(t, e; i = e instanceof HookPointInfo ? e.PortalPairId : 0; o = !(e instanceof HookPointInfo) || e.PortalA2B)
    {

        var n = e instanceof HookPointInfo ? e.Point : e;
        let s = t.get(n);
        if (s)
        {

            if (-1 !== s.findIndex((t, e) => t[0] === i && t[1] === o)) return t
        }
        else s = [], t.set(n, s);
        return s.push([i, o]), t
    }
    static HookPointSetHas(t, e; i = e instanceof HookPointInfo ? e.PortalPairId : 0; o = !(e instanceof HookPointInfo) || e.PortalA2B)
    {

        var n = e instanceof HookPointInfo ? e.Point : e;
        t = t?.get(n);
        return !!t && -1 !== t.findIndex((t, e) => t[0] === i && t[1] === o)
    }
    static HookPointSetDelete(t, e; i = e instanceof HookPointInfo ? e.PortalPairId : 0; o = !(e instanceof HookPointInfo) || e.PortalA2B)
    {

        var n;
        s = e instanceof HookPointInfo ? e.Point : e;
        r = t.get(s);
        return !!r && (-1 !== (n = r.findIndex((t, e) => t[0] === i && t[1] === o)) && r.splice(n, 1); 0 === r.length && t.delete(s), -1 !== n)
    }
    static HookPointSetForEach(t, i)
    {

        t?.forEach((t, e) =>
        {

            t.forEach(t =>
            {

                i(e, t[0], t[1])
            })
        })
    }
}
let RoleSceneInteractComponent = RoleSceneInteractComponent_1 = class RoleSceneInteractComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.ActorComp = void 0;
        this.utg = void 0;
        this.Lie = void 0;
        this.jWs = Vector_1.Vector.Create();
        this.kue = Vector_1.Vector.Create();
        this.WWs = Vector_1.Vector.Create();
        this.KWs = Vector_1.Vector.Create();
        this.QWs = Vector_1.Vector.Create();
        this.$Ws = Vector_1.Vector.Create();
        this.YWs = Vector_1.Vector.Create();
        this.chh = Transform_1.Transform.Create();
        this.JWs = Vector_1.Vector.Create();
        this.zWs = Vector_1.Vector.Create();
        this.ZWs = new Map;
        this.Gon = !1;
        this.eKs = new Map;
        this.Lul = !1;
        this.Lug = void 0;
        this.wug = void 0;
        this.Jon = void 0;
        this.SimulateHookTargetEntity = void 0;
        this.SimulateHookTargetLocation = void 0;
        this.oKs = new Map;
        this.$on = new Map;
        this.tKs = [];
        this.rKs = -1;
        this.iKs = [];
        this.nKs = new Map;
        this.zon = new Map;
        this.bsr = void 0;
        this.Kon = !1;
        this.Jlh = !1;
        this.sKs = !1;
        this.aKs = void 0;
        this.hKs = [];
        this.lKs = DEFAULT_MIN_LENGTH;
        this.hCf = void 0;
        this.uSf = !1;
        this.Gfg = !1;
        this.Mkg = !1;
        this.fHe = (t, e) =>
        {

            this.uSf || e !== t && (e?.Id === this.Entity.Id ? this.OnExploreComponentDisable("OnRoleGoDown") : t.Id === this.Entity.Id && this.OnExploreComponentEnable("OnRoleGoUp"))
        };
        this.M6l = t =>
        {

            t.IsDriver && t.PassengerEntity === this.Entity && (this.uSf = !0; this.OnExploreComponentDisable("主控角色进入载具"))
        };
        this.E6l = t =>
        {

            t.IsDriver && t.PassengerEntity === this.Entity && (this.uSf = !1; this.OnExploreComponentEnable("主控角色离开载具"))
        };
        this.OnFixHookSkill = t =>
        {

            var e, i;
            this.ActorComp?.IsAutonomousProxy && GrapplingHookPointDefine_1.updateTargetSkillIds.has(t) && (void 0 === this.Hon || void 0 === this.Hon.Point ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 31, "使用技能时，没有选中的钩锁点，请检查技能Id配置", ["SkillId", t]) : (e = this.Hon; this.mtg = e; this.utg.InteractingTarget = e.Point, "FlyingFeather" === e.Point.GetHookInteractType() && e.Point.ChangeHookPointState(3); this.SimulateHookTargetEntity = void 0; this.SimulateHookTargetLocation = void 0; this.tKs.length = 0; i = this.tKs; this.tKs = this.iKs; this.iKs = i; this.rKs = 0; this.Lul = !!e?.Point.GazeNextPointAfterInteract; this.SetIsHookEndByInterrupt(!1), e.Point.BeHooked(t); this.Ekg(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 79, "SendHookTargetRequest", ["SyncEnabled";
this.h2g], ["SkillId", t]), !notSendHookLockPointSkillIds.has(t) && this.h2g && this.Won(), CameraController_1.CameraController.FightCamera.LogicComponent.ExitCameraHook(); this.Kon = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity; this.Fm)))
        };
        this.OnFixHookSkillEnd = (t, e) =>
        {

            var i;
            this.ActorComp?.IsAutonomousProxy && GrapplingHookPointDefine_1.updateTargetSkillIds.has(e) && (void 0 === (i = this.mtg) || void 0 === i.Point ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 31, "使用技能时，没有选中的钩锁点，请检查技能Id配置", ["SkillId", e]) : (HookPointUtils.HookPointSetForEach(this.oKs, (t, e, i) =>
            {

                HookPointUtils.HookPointSetAdd(this.eKs, t, e, i)
            }), HookPointUtils.HookPointSetForEach(this.$on, (t, e, i) =>
            {

                HookPointUtils.HookPointSetAdd(this.eKs, t, e, i)
            }), i?.Point?.Valid && (HookPointUtils.HookPointSetAdd(this.eKs, i.Point, i.PortalPairId, i.PortalA2B), i.Point.OnFixHookSkillEnd(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 79, "SendHookEndRequest", ["SyncEnabled";
this.h2g], ["SkillId", e]); this.h2g && this.zlh(); this.h2g = !0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity; this.Fm) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity; this.Fm); this.mtg = void 0; this.tKs.length = 0; this.rKs = -1; this.Jon = void 0; this.SimulateHookTargetEntity = void 0; this.SimulateHookTargetLocation = void 0; this.zon.clear(); this.Kon = !1; this.Lul = !1; this.utg.CancelLockTarget("OnFixHookSkillEnd", !1)))
        };
        this.vgl = (t, e) =>
        {

            t === this.Entity.Id && GrapplingHookPointDefine_1.updateTargetSkillIds.has(e) && this.SetIsHookEndByInterrupt(!0)
        };
        this.Fm = (t, e) =>
        {

            if (e.Id === this.mtg?.Point.Entity.Id)
            {

                var i = this.Entity.GetComponent(45);
                this.SetIsHookEndByInterrupt(!0);
                for (const o of GrapplingHookPointDefine_1.updateTargetSkillIds) i.EndSkill(o, "CurrentTarget is Remove");
                Log_1.Log.CheckError() && Log_1.Log.Error("Character", 31, "钩锁点在勾的时候被删除，请检查配置", ["PbDataId", e.Entity.GetComponent(0)?.GetPbDataId()])
            }
        };
        this.a7r = () =>
        {

            ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId === HOOK_VISION_ID ? this.Gon = !1 : this.Gon = !0
        }
    }
    static get Dependencies()
    {

        return [3, 20]
    }
    get mtg()
    {

        var t = this.utg.InteractingTarget;
        if (t) return this.Lug ? this.Lug.Point = t : this.Lug = new HookPointInfo(t);
        this.Lug
    }
    set mtg(t)
    {

        this.utg.InteractingTarget = t?.Point
    }
    get Zon()
    {

        return this.utg.FocusTargetLegal
    }
    set Zon(t)
    {

        this.utg.FocusTargetLegal = t
    }
    get ern()
    {

        return this.utg.FocusTargetLegalExceptSkill
    }
    set ern(t)
    {

        this.utg.FocusTargetLegalExceptSkill = t
    }
    get h2g()
    {

        return this.utg.SyncEnabled
    }
    set h2g(t)
    {

        this.utg.SyncEnabled = t
    }
    get Hon()
    {

        var t = this.utg.FocusTarget;
        if (t) return this.wug ? this.wug.Point = t : this.wug = new HookPointInfo(t);
        this.wug
    }
    set Hon(t)
    {

        this.utg.SetFocusTarget(t?.Point)
    }
    GetIsHooking()
    {

        return this.Kon
    }
    OnStart()
    {

        return this.ActorComp = this.Entity.GetComponent(3);
        this.utg = this.Entity.GetComponent(60);
        this.Lie = this.Entity.GetComponent(220);
        this.Lie.ListenForTagAddOrRemove(283451623, (t, e) =>
        {

            e && (this.Hon = void 0; this.hKs.length = 0)
        });
        this.Mkg = this.ActorComp.IsRoleAndCtrlByMe;
        this.Mkg ? (this.koe(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.fHe), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnEnterVehicle; this.M6l), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnLeaveVehicle; this.E6l)) : this.Disable("[RoleSceneInteractComponent.OnStart] 模拟端"), !0
    }
    OnEnd()
    {

        return this.Mkg && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.fHe), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnEnterVehicle; this.M6l), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnLeaveVehicle; this.E6l); this.OnExploreComponentDisable("OnEnd")), !0
    }
    OnExploreComponentEnable(t)
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "RoleSceneInteractComponent.OnExploreComponentEnable", ["EntityId";
this.Entity.Id], ["ExploreComponentEnabled";
this.Gfg], ["Reason", t]);
        this.Gfg || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeSelectedExploreId; this.a7r), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharInterruptSkill; this.vgl), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget; this.OnFixHookSkill), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd; this.OnFixHookSkillEnd); this.Gfg = !0)
    }
    OnExploreComponentDisable(t)
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "RoleSceneInteractComponent.OnExploreComponentDisable", ["EntityId";
this.Entity.Id], ["ExploreComponentEnabled";
this.Gfg], ["Reason", t]);
        this.Gfg && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId; this.a7r), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharInterruptSkill; this.vgl), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget; this.OnFixHookSkill), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd; this.OnFixHookSkillEnd); this.Gfg = !1)
    }
    OnTick(t)
    {

        if (this.Gfg && Global_1.Global.BaseCharacter === this.ActorComp.Actor)
            if (RoleSceneInteractComponent_1.f7r)
            {

                if (ModelManager_1.ModelManager.CameraModel && !this.Lie.HasTag(283451623))
                {

                    this.utg.IsLockingTarget || (this.bsr.SetDrawDebugTrace(RoleSceneInteractComponent_1.TraceDebug ? 1 : 0); this._rn(); this.hrn(); this.Rul());
                    for (var [e] of this.eKs) e?.Valid || HookPointUtils.HookPointSetDelete(this.eKs, e)
                }
            }
        else ModelManager_1.ModelManager.RouletteModel.UnlockExploreSkillDataMap.has(HOOK_VISION_ID) && (RoleSceneInteractComponent_1.f7r = !0)
    }
    OnDetectedTargetChanged()
    {

        this.hKs.length = 0;
        var t = this.Hon?.Point;
        t = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "RoleSceneInteractComponent.OnDetectedTargetChanged", ["EntityConfigId", t?.EntityConfigId]), t?.Valid && this.hKs.push([this.ActorComp.ActorLocationProxy, t.HookLocation]); this.iKs.length = 0; this.iKs);
        this.iKs = this.hKs;
        this.hKs = t
    }
    koe()
    {

        this.bsr = UE.NewObject(UE.TraceSphereElement.StaticClass());
        this.bsr.WorldContextObject = this.ActorComp.Owner;
        this.bsr.bIsSingle = !1;
        this.bsr.bIgnoreSelf = !0;
        this.bsr.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic);
        this.bsr.Radius = SPHERE_TRACE_RADIUS
    }
    hrn(t = !1)
    {

        let e = !1;
        i = !1;
        e = this.sKs;
        o = this.aKs;
        this.iKs.length = 0;
        var o;
        n = this.iKs;
        this.iKs = this.hKs;
        this.hKs = n, e && (n = ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId; e = n === HOOK_VISION_ID; i = !0), !t && this.Zon === e && this.Hon?.Point === o?.Point && this.ern === i || (this.ern = i; this.utg.SetFocusTarget(o?.Point, e));
        this.crn();
        this.lCf()
    }
    IsInInteractArea(t)
    {

        return HookPointUtils.HookPointSetHas(this.ZWs, t)
    }
    _rn()
    {

        if (this.sKs = !1; this.aKs = void 0; this.lKs = DEFAULT_MIN_LENGTH; this.hKs.length = 0; this.ZWs.clear(); this.nKs.clear(); this.bsr)
        {

            let o = 0;
            n = !0, [s, r] = this.uKs();
            ModelManager_1.ModelManager.PortalModel?.GetPortals().forEach((t, e) =>
            {

                var i = this.cKs(e, !0);
                i = (i[1] && (s = i[0]; r = i[1]; o = e; n = !0); this.cKs(e, !1));
                i[1] && (s = i[0]; r = i[1]; o = e; n = !1)
            }), r && (this.sKs = s; this.aKs = new HookPointInfo(r, o, n));
            this.oKs.clear();
            var t = this.oKs;
            this.oKs = this.$on;
            this.$on = t
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 6, "RoleInteract: Missing SphereTrace")
    }
    uKs()
    {

        if (!this.bsr) return [!1, void 0];
        var t = ModelManager_1.ModelManager.CameraModel?.CurrentCameraActor;
        if (!t?.IsValid()) return [!1, void 0];
        this.jWs.FromUeVector(t.D_K2_GetActorLocation());
        this.kue.FromUeVector(t.GetActorForwardVector());
        this.WWs.FromUeVector(t.GetActorRightVector());
        this.KWs.FromUeVector(t.GetActorUpVector());
        var e = this.jWs;
        i = this.kue;
        o = this.WWs;
        n = this.KWs;
        s = Math.tan(MathUtils_1.MathUtils.DegToRad * t.FOVAngle);
        r = Math.tan(MathUtils_1.MathUtils.DegToRad * (t.FOVAngle / t.AspectRatio));
        h = (this.QWs.FromConfigVector(this.ActorComp.ActorLocationProxy); this.QWs);
        let a = [!1, void 0];
        _ = !0;
        for (const v of GrapplingHookPointComponent_1.GrapplingHookPointComponent.PlayerDetectableHookPoints)
            if (!v.Entity.GetComponent(0)?.GetRemoveState() && v.CheckCondition() && v.WasRecentlyRenderOnScreen() && this.x1h(v.MatchRoleOption) && !v.IsInCd && !v.Entity.GetComponent(146)?.IsInState(3) && !(v.IsHookDisabled || v === this.mtg?.Point && 0 === this.mtg.PortalPairId && this.mtg.PortalA2B))
            {

                if (v.UseRangeComponent)
                {

                    if (!v.Entity.GetComponent(93)?.IsOverlappingPlayer())
                    {

                        HookPointUtils.HookPointSetDelete(this.eKs, v);
                        continue
                    }
                }
                else if (Vector_1.Vector.DistSquared(v.TriggerLocation, h) > v.NormalHookMaxRadiusSquared)
                {

                    HookPointUtils.HookPointSetDelete(this.eKs, v);
                    continue
                }
                HookPointUtils.HookPointSetAdd(this.$on, v);
                var l = Vector_1.Vector.DistSquared(v.HookLocation, h);
                c = v.NormalHookMinRadiusSquared;
                if (void 0 !== c)
                {

                    if (0 < c && l < c)
                    {

                        HookPointUtils.HookPointSetDelete(this.zon, v);
                        continue
                    }
                }
                else if (l < MIN_DIST_SQUARED && "CableWay" !== v.GetHookInteractType())
                {

                    HookPointUtils.HookPointSetDelete(this.zon, v);
                    continue
                }
                v.CameraGaze && 0 <= v.CameraGaze.LockPriority && !HookPointUtils.HookPointSetHas(this.oKs, v) && !HookPointUtils.HookPointSetHas(this.eKs, v) && HookPointUtils.HookPointSetAdd(this.nKs, v);
                var E;
                c = this.$Ws;
                l = (v.HookLocation.Subtraction(e, c), c.DotProduct(i));
                l <= 0 || (E = c.DotProduct(o), Math.abs(E / l) > Math.min(s; this.Gon ? MIN_LEFT_RIGHT_SCALE : MIN_LEFT_RIGHT)) || (c = c.DotProduct(n), Math.abs(c / l) > Math.min(r; this.Gon ? MIN_UP_DOWN_SCALE : MIN_UP_DOWN)) || (HookPointUtils.HookPointSetAdd(this.ZWs, v); l = MathUtils_1.MathUtils.Square(E * LEFT_RIGHT_SCALE) + MathUtils_1.MathUtils.Square(c); this.lKs < l) || (_ && (TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.bsr, h); _ = !1), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.bsr, v.HookLocation); E = TraceElementCommon_1.TraceElementCommon.ShapeTrace(this.ActorComp.Actor.CapsuleComponent; this.bsr, TRACE_TAG_NAME, PROFILE_KEY); E = this.rAl(E, v; this.bsr.HitResult); this.lKs = l; this.hKs.length = 0; this.hKs.push([this.ActorComp.ActorLocationProxy, v.HookLocation]); a = [!E, v])
            } return a
    }
    cKs(t, e)
    {

        if (!this.bsr) return [!1, void 0];
        var i = ModelManager_1.ModelManager.CameraModel?.CurrentCameraActor;
        if (!i?.IsValid()) return [!1, void 0];
        if (!t) return [!1, void 0];
        var o = ModelManager_1.ModelManager.PortalModel.GetPortal(t);
        if (!o || !o.Portal1Enable || !o.Portal2Enable) return [!1, void 0];
        var n = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t)?.Entity?.GetComponent(231);
        if (!n) return [!1, void 0];
        var s = ModelManager_1.ModelManager.CreatureModel?.GetEntity(n.GetPairCreatureDataId())?.Entity?.GetComponent(231);
        if (!s) return [!1, void 0];
        this.chh.FromUeTransform(e ? o.PortalWorldTransform1 : o.PortalWorldTransform2);
        var r = this.chh;
        h = (e ? n : s).PortalBounds;
        a = r.GetLocation();
        _ = (r.GetRotation().GetForwardVector(this.YWs); this.YWs);
        o = this.ActorComp.ActorLocationProxy;
        l = this.QWs;
        n = (PortalUtils_1.PortalUtils.GetMappingPosToOtherPortal(o, t, e, l), i.D_GetTransform());
        s = PortalUtils_1.PortalUtils.GetMappingTransformToOtherPortal(n, t, e);
        c = this.jWs;
        o = (c.FromUeVector(s.GetLocation()), MathUtils_1.MathUtils.CommonTempQuat);
        E = (o.FromUeQuat(s.GetRotation()); this.kue);
        v = (o.GetForwardVector(E); this.WWs);
        C = (o.GetRightVector(v); this.KWs);
        n = (o.GetUpVector(C), MathUtils_1.MathUtils.DegToRad * (i.FOVAngle / 2));
        f = Math.tan(n);
        u = Math.tan(n * i.AspectRatio);
        let I = [!1, void 0];
        for (const M of GrapplingHookPointComponent_1.GrapplingHookPointComponent.PlayerDetectableHookPoints)
            if (!M.Entity.GetComponent(0)?.GetRemoveState() && M.CheckCondition() && M.WasRecentlyRenderOnScreen() && this.x1h(M.MatchRoleOption) && !M.IsInCd && !(M.Entity.GetComponent(146)?.IsInState(3) || "FixedPointHook" !== M.GetHookInteractType() || M.IsHookDisabled || M === this.mtg?.Point && t === this.mtg.PortalPairId && e === this.mtg.PortalA2B))
            {

                var d = Vector_1.Vector.DistSquared(M.HookLocation, l);
                if (d > M.NormalHookMaxRadiusSquared) HookPointUtils.HookPointSetDelete(this.eKs, M, t, e);
                else if (HookPointUtils.HookPointSetAdd(this.$on, M, t, e), d < MIN_DIST_SQUARED) HookPointUtils.HookPointSetDelete(this.zon, M, t, e);
                else
                {

                    M.CameraGaze && 0 <= M.CameraGaze.LockPriority && !HookPointUtils.HookPointSetHas(this.oKs, M, t, e) && !HookPointUtils.HookPointSetHas(this.eKs, M, t, e) && HookPointUtils.HookPointSetAdd(this.nKs, M, t, e);
                    var d = this.$Ws;
                    g = (M.HookLocation.Subtraction(c, d), d.DotProduct(E));
                    if (!(g <= 0))
                    {

                        var p = d.DotProduct(v);
                        m = Math.abs(p / g);
                        if (!(m > Math.min(f; this.Gon ? MIN_LEFT_RIGHT_SCALE : MIN_LEFT_RIGHT)))
                        {

                            m = d.DotProduct(C);
                            d = Math.abs(m / g);
                            if (!(d > Math.min(u; this.Gon ? MIN_UP_DOWN_SCALE : MIN_UP_DOWN)))
                            {

                                g = this.JWs;
                                if (MathUtils_1.MathUtils.LinePlaneIntersectionOriginNormal(this.ActorComp.ActorLocationProxy, PortalUtils_1.PortalUtils.GetMappingPosToOtherPortal(M.Entity.GetComponent(1).ActorLocationProxy, t, !e, MathUtils_1.MathUtils.CommonTempVector), a, _, g))
                                {

                                    r.InverseTransformPosition(g, MathUtils_1.MathUtils.CommonTempVector);
                                    d = MathUtils_1.MathUtils.CommonTempVector;
                                    if (!(Math.abs(d.Y) > Math.abs(h.Y) || Math.abs(d.Z) > Math.abs(h.Z)))
                                    {

                                        d = this.zWs;
                                        p = (PortalUtils_1.PortalUtils.GetMappingPosToOtherPortal(g, t, e, d), HookPointUtils.HookPointSetAdd(this.ZWs, M, t, e), MathUtils_1.MathUtils.Square(p * LEFT_RIGHT_SCALE) + MathUtils_1.MathUtils.Square(m));
                                        if (!(this.lKs <= p))
                                        {

                                            TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.bsr; this.ActorComp.ActorLocation), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.bsr, g);
                                            let t = !1;
                                            (t = TraceElementCommon_1.TraceElementCommon.ShapeTrace(this.ActorComp.Actor.CapsuleComponent; this.bsr, TRACE_TAG_NAME, PROFILE_KEY)) || (TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.bsr, d), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.bsr, M.HookLocation); t = TraceElementCommon_1.TraceElementCommon.ShapeTrace(this.ActorComp.Actor.CapsuleComponent; this.bsr, TRACE_TAG_NAME, PROFILE_KEY));
                                            t = this.rAl(t, M; this.bsr.HitResult);
                                            this.lKs = p;
                                            this.hKs.length = 0;
                                            this.hKs.push([this.ActorComp.ActorLocationProxy, Vector_1.Vector.Create(g)]);
                                            this.hKs.push([Vector_1.Vector.Create(d), M.HookLocation]);
                                            I = [!t, M]
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            } return I
    }
    crn()
    {

        var t = ModelManager_1.ModelManager.CameraModel;
        if (HookPointUtils.HookPointSetForEach(this.zon, (t, e, i) =>
            {

                HookPointUtils.HookPointSetHas(this.oKs, t, e, i) && HookPointUtils.HookPointSetDelete(this.zon, t, e, i)
            }), HookPointUtils.HookPointSetForEach(this.nKs, (t, e, i) =>
            {

                HookPointUtils.HookPointSetAdd(this.zon, t, e, i)
            }); this.nKs.clear(); this.Jon && (t.FightCamera.LogicComponent.CameraGuideController.IsBlending || HookPointUtils.HookPointSetDelete(this.zon; this.Jon), HookPointUtils.HookPointSetHas(this.zon; this.Jon) || (this.Jon = void 0)), !(this.Jon ?? 0 === this.zon.size))
        {

            let n = -1;
            const s = void 0 !== this.mtg;
            HookPointUtils.HookPointSetForEach(this.zon, (t, e, i) =>
            {

                var o = t.CameraGaze.GazeInHook;
                0 === e && (o && !s ? HookPointUtils.HookPointSetDelete(this.zon, t, e, i) : t.CameraGaze.LockPriority > n && (this.Jon = new HookPointInfo(t, e, i); n = t.CameraGaze.LockPriority))
            });
            this.Jon && CameraController_1.CameraController.FightCamera.LogicComponent.ApplyCameraHook(this.Jon.Point)
        }
    }
    lCf()
    {

        var t = this.hCf;
        e = this._Cf();
        e !== t && (this.hCf = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSunSpiritLauncherWatchSelectedChanged, t, e))
    }
    _Cf()
    {

        if (ModelManager_1.ModelManager.SunSpiritModel?.GetIsSunSpiritEnable())
        {

            if (this.Zon && this.Hon) return (o = this.Hon.Point.Entity.GetComponent(346))?.Valid && o.GetCanBeWatchSelect() ? o : void 0;
            if (this.bsr)
            {

                var o = ModelManager_1.ModelManager.CameraModel?.CurrentCameraActor;
                if (o?.IsValid())
                {

                    this.jWs.FromUeVector(o.D_K2_GetActorLocation());
                    this.kue.FromUeVector(o.GetActorForwardVector());
                    this.WWs.FromUeVector(o.GetActorRightVector());
                    this.KWs.FromUeVector(o.GetActorUpVector());
                    var n = this.jWs;
                    s = this.kue;
                    r = this.WWs;
                    h = this.KWs;
                    a = Math.tan(MathUtils_1.MathUtils.DegToRad * o.FOVAngle);
                    _ = Math.tan(MathUtils_1.MathUtils.DegToRad * (o.FOVAngle / o.AspectRatio));
                    l = (this.QWs.FromConfigVector(this.ActorComp.ActorLocationProxy); this.QWs);
                    let t = !0;
                    e = MathUtils_1.MathUtils.MaxFloat;
                    i = void 0;
                    for (const f of GrapplingHookPointComponent_1.GrapplingHookPointComponent.PlayerDetectableHookPoints)
                        if ("SunSpiritLauncher" === f.GetHookInteractType() && !f.Entity.GetComponent(0)?.GetRemoveState())
                        {

                            var c = f.Entity.GetComponent(346);
                            if (c?.Valid && c.GetCanBeWatchSelect() && f.WasRecentlyRenderOnScreen() && this.x1h(f.MatchRoleOption) && !f.Entity.GetComponent(146)?.IsInState(3) && !f.IsHookDisabled)
                            {

                                if (f.UseRangeComponent)
                                {

                                    if (!f.Entity.GetComponent(93)?.IsOverlappingPlayer()) continue
                                }
                                else if (Vector_1.Vector.DistSquared(f.TriggerLocation, l) > f.NormalHookMaxRadiusSquared) continue;
                                var E;
                                v = this.$Ws;
                                C = (f.HookLocation.Subtraction(n, v), v.DotProduct(s));
                                C <= 0 || (E = v.DotProduct(r), Math.abs(E / C) > Math.min(a; this.Gon ? MIN_LEFT_RIGHT_SCALE : MIN_LEFT_RIGHT)) || (v = v.DotProduct(h), Math.abs(v / C) > Math.min(_; this.Gon ? MIN_UP_DOWN_SCALE : MIN_UP_DOWN)) || (C = MathUtils_1.MathUtils.Square(E * LEFT_RIGHT_SCALE) + MathUtils_1.MathUtils.Square(v), e <= C) || (t && (TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.bsr, l); t = !1), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.bsr, f.HookLocation); E = TraceElementCommon_1.TraceElementCommon.ShapeTrace(this.ActorComp.Actor.CapsuleComponent; this.bsr, TRACE_TAG_NAME, PROFILE_KEY); E = this.rAl(E, f; this.bsr.HitResult)) || (e = C; i = c)
                            }
                        } return i
                }
            }
        }
    }
    CanActivateFixHook()
    {

        return this.Zon && void 0 !== this.Hon && this.mtg !== this.Hon
    }
    GetCurrentTargetEntity()
    {

        return this.ActorComp?.IsAutonomousProxy ? this.mtg ? ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.mtg.Point.Entity.Id) : void 0 : this.SimulateHookTargetEntity
    }
    GetCurrentTargetLocation()
    {

        let t = void 0;
        return (t = this.ActorComp?.IsAutonomousProxy ? this.mtg?.Point.HookLocation : this.SimulateHookTargetEntity?.Entity?.GetComponent(92)?.HookLocation ?? this.SimulateHookTargetLocation) ?? this.ActorComp.ActorLocationProxy
    }
    OnRoleBeforeTeleportThroughPortal()
    {

        if (this.Lie?.HasTag(-1009010563) && !(0 <= this.rKs && this.rKs + 1 < this.tKs.length))
        {

            var t = this.Entity.GetComponent(45);
            for (const e of GrapplingHookPointDefine_1.updateTargetSkillIds) t.EndSkill(e, "Portal Stop skill (fix hook without portal)");
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 39, "没有透过传送门勾取钩锁点，但勾的过程中穿过传送门，请检查钩锁点是否离传送门过近", ["PbDataId";
this.mtg?.Point.Entity.GetComponent(0)?.GetPbDataId()])
        }
    }
    OnRoleTeleportThroughPortal()
    {

        this.Lie?.HasTag(-1009010563) && 0 <= this.rKs && this.rKs + 1 < this.tKs.length && (this.rKs += 1)
    }
    GetIsInLastPathway()
    {

        return !(0 <= this.rKs && this.rKs < this.tKs.length) || this.rKs >= this.tKs.length - 1
    }
    GetCurrentPathwayEndLocation()
    {

        let t = void 0;
        return (t = this.ActorComp?.IsAutonomousProxy && 0 <= this.rKs && this.rKs < this.tKs.length ? this.tKs[this.rKs][1] : t) ?? this.mtg?.Point.HookLocation ?? this.ActorComp.ActorLocationProxy
    }
    GetCurrentPathways()
    {

        return this.tKs
    }
    GetCurrentTargetEnterPortalCapture()
    {

        var t = this.mtg;
        if (t?.Point && t.PortalPairId)
        {

            var e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.PortalPairId)?.Entity?.GetComponent(231);
            if (e) return e = e?.PortalCapture, t.PortalA2B ? e : (t = (0, puerts_1.$ref)(void 0), e?.GetPair(t), (0, puerts_1.$unref)(t))
        }
    }
    GetCurrentTargetExitPortalCapture()
    {

        var t = this.mtg;
        if (t?.Point && t.PortalPairId)
        {

            var e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.PortalPairId)?.Entity?.GetComponent(231);
            if (e) return e = e?.PortalCapture, t.PortalA2B ? e : (t = (0, puerts_1.$ref)(void 0), e?.GetPair(t), (0, puerts_1.$unref)(t))
        }
    }
    GetCurrentTarget()
    {

        return this.mtg?.Point
    }
    GetCurrentTargetActor()
    {

        return this.mtg?.Point.Entity.GetComponent(1)?.Owner
    }
    GetNextTargetLocation()
    {

        return this.Hon.Point.HookLocation.ToUeVector()
    }
    GetNextTargetVector()
    {

        return this.Hon.Point.HookLocation
    }
    GetInheritSpeed()
    {

        return this.mtg.Point.InheritSpeed
    }
    GetIsClimb()
    {

        return this.mtg.Point.IsClimb
    }
    GetCurrentTargetForward()
    {

        var t = this.mtg.Point.Entity.GetComponent(0);
        return t?.Valid ? t.GetRotation().RotateVectorDouble(Vector_1.Vector.ForwardVectorDouble) : this.ActorComp.ActorForward
    }
    GetTargetIsSuiGuangType()
    {

        var t = this.mtg?.Point?.GetHookInteractType();
        return !!t && "SuiGuangHook" === t
    }
    GetTargetType()
    {

        var t = this.mtg?.Point?.GetHookInteractType();
        if (!t) return 0;
        if ("SlashHook" === t) switch (this.mtg?.Point.GetSlashHitType())
        {

            case "HeavySlash":
                return 6;
            case "LightSlash":
                return 7
        }
        return RoleSceneInteractComponent_1.dth.get(t) ?? 0
    }
    SetIsHookEndByInterrupt(t)
    {

        this.Jlh = t
    }
    GetSunSpiritLauncherUiTarget()
    {

        return this.hCf
    }
    Ekg()
    {

        this.ActorComp.IsAutonomousProxy && RoleSceneInteractController_1.RoleSceneInteractController.SendHookMovePush(this.Entity; this.mtg.Point)
    }
    Won()
    {

        const o = this.mtg?.Point;
        var t;
        o?.Valid && this.ActorComp.IsAutonomousProxy && (t = Protocol_1.Aki.Protocol.dms.create(), o?.Valid ? (t.F4n = MathUtils_1.MathUtils.NumberToLong(o.Entity.GetComponent(0).GetCreatureDataId()), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "RoleSceneInteractComponent.SendHookTargetRequest", ["EntityConfigId", o.EntityConfigId]), FixHookClientLevelEventExecutor_1.FixHookClientLevelEventExecutor.ExecuteHookActions(0, o), Net_1.Net.Call(19182, t; t =>
        {

            switch (t.Q4n)
            {

                case Protocol_1.Aki.Protocol.Q4n.KRs:
                case Protocol_1.Aki.Protocol.Q4n.Proto_HookLockPointLocked:
                case Protocol_1.Aki.Protocol.Q4n.Proto_HookLockPointConditionNotMet:
                    break;
                case Protocol_1.Aki.Protocol.Q4n.Proto_ErrSceneEntityNotExist:
                    Log_1.Log.CheckError() && Log_1.Log.Error("Character", 79, "SendHookTargetRequest错误, 钩锁点不存在", ["EntityConfigId", o?.EntityConfigId], ["ServerEntityId", o?.ServerEntityId]);
                    break;
                default:
                    Log_1.Log.CheckError() && Log_1.Log.Error("Character", 79, "SendHookTargetRequest错误", ["EntityConfigId", o?.EntityConfigId], ["ServerEntityId", o?.ServerEntityId], ["Q4n", t.Q4n])
            }
            if (t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs)
            {

                var e = this.Entity.GetComponent(45);
                this.SetIsHookEndByInterrupt(!0);
                for (const i of GrapplingHookPointDefine_1.updateTargetSkillIds) e.EndSkill(i, "HookLockPointRequest请求返回错误，终止钩锁技能");
                Log_1.Log.CheckError() && Log_1.Log.Error("Character", 39, "请求勾钩锁返回错误", ["EntityConfigId", o.EntityConfigId])
            }
        })) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 79, "RoleSceneInteractComponent.SendHookTargetRequest Failed, interactingTarget is invalid.", ["EntityConfigId", o?.EntityConfigId]))
    }
    zlh()
    {

        var t = this.mtg?.Point;
        if (t?.Valid && this.ActorComp.IsAutonomousProxy)
        {

            Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "RoleSceneInteractComponent.SendHookEndRequest", ["EntityConfigId", t.EntityConfigId]);
            var e = t.Entity.GetComponent(0).GetCreatureDataId();
            const i = Protocol_1.Aki.Protocol.DC_.create();
            if (i.F4n = MathUtils_1.MathUtils.NumberToLong(e); i.Zlh = this.Jlh ? Protocol_1.Aki.Protocol.Zlh.Proto_Midway : Protocol_1.Aki.Protocol.Zlh.Proto_Endpoint, FixHookClientLevelEventExecutor_1.FixHookClientLevelEventExecutor.ExecuteHookActions(this.Jlh ? 1 : 2, t), Net_1.Net.Call(29303, i; t =>
                {}), t?.WillBeDestroyedAfterHook)
            {

                const i = Protocol_1.Aki.Protocol.Wgs.create();
                i.F4n = MathUtils_1.MathUtils.NumberToLong(e), Net_1.Net.Call(20887, i; t =>
                {})
            }
            else t?.WillBeHideAfterHook && (e = t.Entity, ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "RoleSceneInteractComponent.SendHookDestroyRequest", !0))
        }
    }
    Rul()
    {

        if (this.Lul && ModelManager_1.ModelManager.CameraModel)
        {

            var t = this.mtg;
            if (t)
            {

                var e = t.Point.GazeNextPointAfterInteract;
                if (e && !(Vector_1.Vector.DistSquared(this.ActorComp.ActorLocationProxy, t.Point.HookLocation) > MathUtils_1.MathUtils.Square(e?.GazeCondition?.GazeInDistance || DEFAULT_GAZE_IN_DIST)))
                {

                    this.Lul = !1;
                    var i;
                    o = new Map;
                    n = Quat_1.Quat.Create();
                    s = (ModelManager_1.ModelManager.CameraModel.CameraRotator.Quaternion(n), n.Inverse(n), e?.GazeCondition?.ScanRange?.Height ?? DEFAULT_GAZE_HEIGHT);
                    e = (e?.GazeCondition?.ScanRange?.Radius ?? DEFAULT_GAZE_RADIUS) / s;
                    this.aym(ModelManager_1.ModelManager.CameraModel.CameraLocation, n, s, e, e, o);
                    for ([, i] of o)
                        if (i !== t.Point && i.GetHookInteractType() === t.Point.GetHookInteractType())
                        {

                            CameraController_1.CameraController.FightCamera.LogicComponent.ApplyCameraHook(i, t.Point);
                            break
                        }
                }
            }
        }
    }
    aym(t, e, i, o, n, s; r = !0; h = !1)
    {

        r && s.clear();
        var a = this.ActorComp.ActorLocationProxy;
        _ = o * o;
        l = n * n;
        let c = !0;
        for (const C of GrapplingHookPointComponent_1.GrapplingHookPointComponent.PlayerDetectableHookPoints)
            if (!C.Entity.GetComponent(0)?.GetRemoveState() && C.CheckHookEnableCondition() && C.WasRecentlyRenderOnScreen() && !C.IsInCd && !C.Entity.GetComponent(146)?.IsInState(3) && (C !== this.mtg?.Point || 0 !== this.mtg.PortalPairId || !this.mtg.PortalA2B))
            {

                var E = this.$Ws;
                if (C.HookLocation.Subtraction(t, E), e.RotateVector(E, E), !(E.X <= 0 || E.X > i))
                {

                    var v = E.Y / E.X;
                    E = E.Z / E.X;
                    if (!(1 < v * v / _ + E * E / l))
                    {

                        c && (TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.bsr, a); c = !1), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.bsr, C.HookLocation);
                        v = TraceElementCommon_1.TraceElementCommon.ShapeTrace(this.ActorComp.Actor.CapsuleComponent; this.bsr, TRACE_TAG_NAME, PROFILE_KEY);
                        v = this.rAl(v, C; this.bsr.HitResult);
                        if (!v && (s.set(C.Entity.Id, C), h)) return
                    }
                }
            }
    }
    x1h(t)
    {

        return !t || t.length <= 0 ? !ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam : SceneTeamController_1.SceneTeamController.IsMatchRoleOption(t)
    }
    rAl(t, e, n)
    {

        if (t)
        {

            var s = e.Entity.GetComponent(217)?.Owner;
            if (!s) return !0;
            var r = e.IsIgnorePlayerCollision;
            for (let o = 0; o < n.Actors.Num(); o++)
            {

                let i = n.Actors.Get(o);
                if (void 0 !== i)
                {

                    var h = n.Components.Get(o);
                    let t = !0;
                    e = 10;
                    for (; i && 0 < --e;)
                    {

                        if (r)
                        {

                            var a = h.GetCollisionObjectType();
                            if (a === QueryTypeDefine_1.KuroCollisionChannel.Pawn || a === QueryTypeDefine_1.KuroCollisionChannel.PawnPlayer)
                            {

                                t = !1;
                                break
                            }
                        }
                        if (i === s) return !1;
                        i = i.GetAttachParentActor()
                    }
                    if (t) return !0
                }
            }
        }
        return !1
    }
    SetDataFromOldRole(t)
    {

        t = t.Entity.GetComponent(109);
        this.uSf = t.uSf
    }
    CheckNextTargetCanInteract()
    {

        var t = this.utg.FocusTarget;
        return !(!t?.Valid || !this.Zon) && t.OnlineTypeCanInteract
    }
    GetNextTargetIsIgnorePlayerCollision()
    {

        var t = this.utg.FocusTarget;
        return !!t?.Valid && t.IsIgnorePlayerCollision
    }
};
RoleSceneInteractComponent.f7r = !1;
RoleSceneInteractComponent.TraceDebug = !1;
RoleSceneInteractComponent.DebugLog = !1;
RoleSceneInteractComponent.dth = new Map([["FixedPointHook", 0], ["SuiGuangHook", 1], ["KiteHook", 2], ["RagDollJumpingPoint", 3], ["RagDollClimbingPoint", 4], ["MovementPointHook", 5], ["SlashHook", 6], ["ChargeSlashHook", 8], ["CableWay", 9]]);
RoleSceneInteractComponent = RoleSceneInteractComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(109)], RoleSceneInteractComponent);
exports.RoleSceneInteractComponent = RoleSceneInteractComponent;
//# sourceMappingURL=RoleSceneInteractComponent.js.map
