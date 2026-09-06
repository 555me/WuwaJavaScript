"use strict";
var BaseSceneInteractComponent_1;
__decorate = this && this.__decorate || function (t, e, n, r)
{
    var o;
    i = arguments.length;
    s = i < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, n) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, n, r);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (s = (i < 3 ? o(s) : 3 < i ? o(e, n, s) : o(e, n)) || s);
    return 3 < i && s && Object.defineProperty(e, n, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseSceneInteractComponent = exports.HookPointUtils = exports.HookPointInfo = void 0;
const puerts_1 = require("puerts");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
ModelManager_1 = require("../../../../Manager/ModelManager");
class HookPointInfo
{
    constructor(t; e = 0; n = !0)
    {
        this.Point = t;
        this.PortalPairId = e;
        this.PortalA2B = n
    }
}
exports.HookPointInfo = HookPointInfo;
class HookPointUtils
{
    static HookPointEqual(t, e)
    {
        return t.Point === e.Point && t.PortalPairId === e.PortalPairId && t.PortalA2B === e.PortalA2B
    }
    static HookPointSetAdd(t, e; n = e instanceof HookPointInfo ? e.PortalPairId : 0; r = !(e instanceof HookPointInfo) || e.PortalA2B)
    {
        var o = e instanceof HookPointInfo ? e.Point : e;
        let i = t.get(o);
        if (i)
        {
            if (-1 !== i.findIndex((t, e) => t[0] === n && t[1] === r)) return t
        }
        else i = [], t.set(o, i);
        return i.push([n, r]), t
    }
    static HookPointSetHas(t, e; n = e instanceof HookPointInfo ? e.PortalPairId : 0; r = !(e instanceof HookPointInfo) || e.PortalA2B)
    {
        var o = e instanceof HookPointInfo ? e.Point : e;
        t = t?.get(o);
        return !!t && -1 !== t.findIndex((t, e) => t[0] === n && t[1] === r)
    }
    static HookPointSetDelete(t, e; n = e instanceof HookPointInfo ? e.PortalPairId : 0; r = !(e instanceof HookPointInfo) || e.PortalA2B)
    {
        var o;
        i = e instanceof HookPointInfo ? e.Point : e;
        s = t.get(i);
        return !!s && (-1 !== (o = s.findIndex((t, e) => t[0] === n && t[1] === r)) && s.splice(o, 1); 0 === s.length && t.delete(i), -1 !== o)
    }
    static HookPointSetForEach(t, n)
    {
        t?.forEach((t, e) =>
        {
            t.forEach(t =>
            {
                n(e, t[0], t[1])
            })
        })
    }
}
exports.HookPointUtils = HookPointUtils;
let BaseSceneInteractComponent = BaseSceneInteractComponent_1 = class BaseSceneInteractComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.ExploreComponent = void 0;
        this.IsHooking = !1;
        this.CurrentInteractingTargetWrapper = void 0;
        this.NextTargetWrapper = void 0;
        this.SimulateHookTargetEntity = void 0;
        this.SimulateHookTargetLocation = void 0;
        this.CurrentPathways = [];
        this.CurrentPathwayIndex = -1
    }
    GetIsHooking()
    {
        return this.IsHooking
    }
    OnStart()
    {
        return this.ActorComp = this.Entity.GetComponent(1);
        this.ExploreComponent = this.Entity.GetComponent(60), !0
    }
    get CurrentInteractingTarget()
    {
        if (this.ExploreComponent?.Valid)
        {
            var t = this.ExploreComponent.InteractingTarget;
            if (t) return this.CurrentInteractingTargetWrapper ? this.CurrentInteractingTargetWrapper.Point = t : this.CurrentInteractingTargetWrapper = new HookPointInfo(t);
            this.CurrentInteractingTargetWrapper
        }
    }
    set CurrentInteractingTarget(t)
    {
        this.ExploreComponent?.Valid && (this.ExploreComponent.InteractingTarget = t?.Point)
    }
    GetCurrentTarget()
    {
        return this.CurrentInteractingTarget?.Point
    }
    GetCurrentTargetActor()
    {
        return this.CurrentInteractingTarget?.Point.Entity.GetComponent(1)?.Owner
    }
    GetInheritSpeed()
    {
        return this.CurrentInteractingTarget.Point.InheritSpeed
    }
    GetIsClimb()
    {
        return this.CurrentInteractingTarget.Point.IsClimb
    }
    GetCurrentTargetEnterPortalCapture()
    {
        var t = this.CurrentInteractingTarget;
        if (t?.Point && t.PortalPairId)
        {
            var e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.PortalPairId)?.Entity?.GetComponent(236);
            if (e) return e = e?.PortalCapture, t.PortalA2B ? e : (t = (0, puerts_1.$ref)(void 0), e?.GetPair(t), (0, puerts_1.$unref)(t))
        }
    }
    GetCurrentTargetExitPortalCapture()
    {
        var t = this.CurrentInteractingTarget;
        if (t?.Point && t.PortalPairId)
        {
            var e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.PortalPairId)?.Entity?.GetComponent(236);
            if (e) return e = e?.PortalCapture, t.PortalA2B ? e : (t = (0, puerts_1.$ref)(void 0), e?.GetPair(t), (0, puerts_1.$unref)(t))
        }
    }
    SetIsHookEndByInterrupt(t)
    {
        this.ExploreComponent?.SetIsHookEndByInterruptProxy(t)
    }
    get NextLegal()
    {
        return this.ExploreComponent.FocusTargetLegal
    }
    set NextLegal(t)
    {
        this.ExploreComponent.FocusTargetLegal = t
    }
    get NextLegalExceptSkill()
    {
        return this.ExploreComponent.FocusTargetLegalExceptSkill
    }
    set NextLegalExceptSkill(t)
    {
        this.ExploreComponent.FocusTargetLegalExceptSkill = t
    }
    get SyncEnabled()
    {
        return this.ExploreComponent.SyncEnabled
    }
    set SyncEnabled(t)
    {
        this.ExploreComponent.SyncEnabled = t
    }
    get NextTarget()
    {
        var t = this.ExploreComponent.FocusTarget;
        if (t) return this.NextTargetWrapper ? this.NextTargetWrapper.Point = t : this.NextTargetWrapper = new HookPointInfo(t);
        this.NextTargetWrapper
    }
    set NextTarget(t)
    {
        this.ExploreComponent.SetFocusTarget(t?.Point)
    }
    GetNextTargetLocation()
    {
        return this.NextTarget.Point.HookLocation.ToUeVector()
    }
    GetNextTargetVector()
    {
        return this.NextTarget.Point.HookLocation
    }
    CheckNextTargetCanInteract()
    {
        var t = this.ExploreComponent.FocusTarget;
        return !(!t || !this.NextLegal) && t.OnlineTypeCanInteract
    }
    GetNextTargetIsIgnorePlayerCollision()
    {
        var t = this.ExploreComponent.FocusTarget;
        return !!t && t.IsIgnorePlayerCollision
    }
    GetCurrentTargetEntity()
    {
        return this.ActorComp?.IsAutonomousProxy ? this.CurrentInteractingTarget ? ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.CurrentInteractingTarget.Point.Entity.Id) : void 0 : this.SimulateHookTargetEntity
    }
    GetCurrentTargetLocation()
    {
        let t = void 0;
        return (t = this.ActorComp?.IsAutonomousProxy ? this.CurrentInteractingTarget?.Point.HookLocation : this.SimulateHookTargetEntity?.Entity?.GetComponent(93)?.HookLocation ?? this.SimulateHookTargetLocation) ?? this.ActorComp.ActorLocationProxy
    }
    GetCurrentPathwayEndLocation()
    {
        let t = void 0;
        return (t = this.ActorComp?.IsAutonomousProxy && 0 <= this.CurrentPathwayIndex && this.CurrentPathwayIndex < this.CurrentPathways.length ? this.CurrentPathways[this.CurrentPathwayIndex][1] : t) ?? this.CurrentInteractingTarget?.Point.HookLocation ?? this.ActorComp.ActorLocationProxy
    }
    GetCurrentPathways()
    {
        return this.CurrentPathways
    }
    GetIsInLastPathway()
    {
        return !(0 <= this.CurrentPathwayIndex && this.CurrentPathwayIndex < this.CurrentPathways.length) || this.CurrentPathwayIndex >= this.CurrentPathways.length - 1
    }
    GetCurrentTargetForward()
    {
        var t = this.CurrentInteractingTarget.Point.Entity.GetComponent(0);
        return t?.Valid ? t.GetRotation().RotateVectorDouble(Vector_1.Vector.ForwardVectorDouble) : this.ActorComp.ActorForward
    }
    GetTargetIsSuiGuangType()
    {
        var t = this.CurrentInteractingTarget?.Point?.GetHookInteractType();
        return !!t && "SuiGuangHook" === t
    }
    GetTargetType()
    {
        var t = this.CurrentInteractingTarget?.Point?.GetHookInteractType();
        if (!t) return 0;
        if ("SlashHook" === t) switch (this.CurrentInteractingTarget?.Point.GetSlashHitType())
        {
            case "HeavySlash":
                return 6;
            case "LightSlash":
                return 7
        }
        return BaseSceneInteractComponent_1.dth.get(t) ?? 0
    }
    CanActivateFixHook()
    {
        return this.NextLegal && void 0 !== this.NextTarget && this.CurrentInteractingTarget !== this.NextTarget
    }
};
BaseSceneInteractComponent.dth = new Map([["FixedPointHook", 0], ["SuiGuangHook", 1], ["KiteHook", 2], ["RagDollJumpingPoint", 3], ["RagDollClimbingPoint", 4], ["MovementPointHook", 5], ["SlashHook", 6], ["ChargeSlashHook", 8], ["CableWay", 9]]);
BaseSceneInteractComponent = BaseSceneInteractComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(111)], BaseSceneInteractComponent);
exports.BaseSceneInteractComponent = BaseSceneInteractComponent;
//# sourceMappingURL=BaseSceneInteractComponent.js.map
