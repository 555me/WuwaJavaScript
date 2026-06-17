"use strict";
var __decorate = this && this.__decorate || function (t, e, o, n) {
    var r, i = arguments.length,
        s = i < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, o, n);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (s = (i < 3 ? r(s) : 3 < i ? r(e, o, s) : r(e, o)) ||
            s);
    return 3 < i && s && Object.defineProperty(e, o, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BaseSceneInteractComponent = exports.HookPointUtils = exports.HookPointInfo = void 0;
const puerts_1 = require("puerts"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class HookPointInfo {
    constructor(t, e = 0, o = !0) {
        this.Point = t, this.PortalPairId = e, this.PortalA2B = o
    }
}
exports.HookPointInfo = HookPointInfo;
class HookPointUtils {
    static HookPointEqual(t, e) {
        return t.Point === e.Point && t.PortalPairId === e.PortalPairId && t.PortalA2B === e.PortalA2B
    }
    static HookPointSetAdd(t, e, o = e instanceof HookPointInfo ? e.PortalPairId : 0, n = !(
        e instanceof HookPointInfo) || e.PortalA2B) {
        var r = e instanceof HookPointInfo ? e.Point : e;
        let i = t.get(r);
        if (i) {
            if (-1 !== i.findIndex((t, e) => t[0] === o && t[1] === n)) return t
        } else i = [], t.set(r, i);
        return i.push([o, n]), t
    }
    static HookPointSetHas(t, e, o = e instanceof HookPointInfo ? e.PortalPairId : 0, n = !(
        e instanceof HookPointInfo) || e.PortalA2B) {
        var r = e instanceof HookPointInfo ? e.Point : e,
            t = t?.get(r);
        return !!t && -1 !== t.findIndex((t, e) => t[0] === o && t[1] === n)
    }
    static HookPointSetDelete(t, e, o = e instanceof HookPointInfo ? e.PortalPairId : 0, n = !(
        e instanceof HookPointInfo) || e.PortalA2B) {
        var r, i = e instanceof HookPointInfo ? e.Point : e,
            s = t.get(i);
        return !!s && (-1 !== (r = s.findIndex((t, e) => t[0] === o && t[1] === n)) && s.splice(r, 1), 0 === s
            .length && t.delete(i), -1 !== r)
    }
    static HookPointSetForEach(t, o) {
        t?.forEach((t, e) => {
            t.forEach(t => {
                o(e, t[0], t[1])
            })
        })
    }
}
exports.HookPointUtils = HookPointUtils;
let BaseSceneInteractComponent = class BaseSceneInteractComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.ExploreComponent = void 0, this
            .CurrentInteractingTargetWrapper = void 0, this.SimulateHookTargetEntity = void 0, this
            .SimulateHookTargetLocation = void 0, this.CurrentPathways = [], this.CurrentPathwayIndex = -1
    }
    OnStart() {
        return this.ActorComp = this.Entity.GetComponent(1), this.ExploreComponent = this.Entity.GetComponent(
            59), !0
    }
    get CurrentInteractingTarget() {
        var t = this.ExploreComponent.InteractingTarget;
        if (t) return this.CurrentInteractingTargetWrapper ? this.CurrentInteractingTargetWrapper.Point = t :
            this.CurrentInteractingTargetWrapper = new HookPointInfo(t), this
            .CurrentInteractingTargetWrapper
    }
    set CurrentInteractingTarget(t) {
        this.ExploreComponent.InteractingTarget = t?.Point
    }
    GetCurrentTarget() {
        return this.CurrentInteractingTarget?.Point
    }
    GetCurrentTargetActor() {
        return this.CurrentInteractingTarget?.Point.Entity.GetComponent(1)
            ?.Owner
    }
    GetCurrentTargetEnterPortalCapture() {
        var t = this.CurrentInteractingTarget;
        if (t?.Point && t.PortalPairId) {
            var e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.PortalPairId)
                ?.Entity?.GetComponent(232);
            if (e) return e = e?.PortalCapture, t.PortalA2B ? e : (t = (0, puerts_1.$ref)(void 0), e?.GetPair(
                t), (0, puerts_1.$unref)(t))
        }
    }
    GetCurrentTargetExitPortalCapture() {
        var t = this.CurrentInteractingTarget;
        if (t?.Point && t.PortalPairId) {
            var e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.PortalPairId)
                ?.Entity?.GetComponent(232);
            if (e) return e = e?.PortalCapture, t.PortalA2B ? e : (t = (0, puerts_1.$ref)(void 0), e?.GetPair(
                t), (0, puerts_1.$unref)(t))
        }
    }
    GetCurrentTargetEntity() {
        return this.ActorComp?.IsAutonomousProxy ? this.CurrentInteractingTarget ? ModelManager_1.ModelManager
            .CreatureModel.GetEntityById(this.CurrentInteractingTarget.Point.Entity.Id) : void 0 : this
            .SimulateHookTargetEntity
    }
    GetCurrentTargetLocation() {
        let t = void 0;
        return (t = this.ActorComp?.IsAutonomousProxy ? this.CurrentInteractingTarget?.Point.HookLocation : this
            .SimulateHookTargetEntity?.Entity?.GetComponent(92)
            ?.HookLocation ?? this.SimulateHookTargetLocation) ?? this.ActorComp.ActorLocationProxy
    }
    GetCurrentPathwayEndLocation() {
        let t = void 0;
        return (t = this.ActorComp?.IsAutonomousProxy && 0 <= this.CurrentPathwayIndex && this
                .CurrentPathwayIndex < this.CurrentPathways.length ? this.CurrentPathways[this
                    .CurrentPathwayIndex][1] : t) ?? this.CurrentInteractingTarget?.Point.HookLocation ?? this
            .ActorComp.ActorLocationProxy
    }
    GetCurrentPathways() {
        return this.CurrentPathways
    }
    GetIsInLastPathway() {
        return !(0 <= this.CurrentPathwayIndex && this.CurrentPathwayIndex < this.CurrentPathways.length) ||
            this.CurrentPathwayIndex >= this.CurrentPathways.length - 1
    }
};
BaseSceneInteractComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(109)], BaseSceneInteractComponent),
    exports.BaseSceneInteractComponent = BaseSceneInteractComponent;
//# sourceMappingURL=BaseSceneInteractComponent.js.map
