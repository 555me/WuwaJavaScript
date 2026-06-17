"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NpcInterestEventController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    Global_1 = require("../../../../Global"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../../Utils/GravityUtils"),
    TICK_INTERVAL_TIME = 500;
class InterestActionBase {
    constructor() {
        this.Type = 0, this.IsExclusive = !1, this.Priority = 0
    }
    OnEnter(t, e) {}
    OnLeave(t, e) {}
    GetPriority(t, e) {
        return 0
    }
}
InterestActionBase.TmpVector1 = Vector_1.Vector.Create();
class InterestActionLookAt extends InterestActionBase {
    constructor() {
        super(...arguments), this.Type = 0, this.IsExclusive = !0
    }
    OnEnter(t, e) {
        t = t.GetComponent(203);
        t && (e = this.kwm(e)) && t.SightTarget(e, 0)
    }
    OnLeave(t, e) {
        t = t.GetComponent(203);
        t && t.SightTarget(void 0, 0)
    }
    GetPriority(t, e) {
        t = t.GetComponent(1);
        return t && e.GetLocation(InterestActionBase.TmpVector1) ? Vector_1.Vector.DistSquared(t.ActorLocationProxy,
            InterestActionBase.TmpVector1) : 1 / 0
    }
    kwm(t) {
        switch (t.Type) {
            case 1:
                return t.Position;
            case 0:
                return t.GetEntity()
                    ?.GetComponent(1);
            default:
                return
        }
    }
}
class InterestItemBase {
    constructor() {
        this.Type = 1
    }
    GetLocation(t) {
        return !1
    }
    GetDebugInfo() {
        return ""
    }
}
InterestItemBase.TempVector1 = Vector_1.Vector.Create();
class InterestItemEntity extends InterestItemBase {
    constructor() {
        super(...arguments), this.Type = 0, this.PbDataId = 0
    }
    GetLocation(t) {
        var e = this.GetEntity()
            ?.GetComponent(1);
        return !!e && (t.DeepCopy(e.ActorLocationProxy), !0)
    }
    GetDebugInfo() {
        return String(this.PbDataId)
    }
    GetEntity() {
        return -1 === this.PbDataId ? Global_1.Global.BaseCharacter?.GetEntityNoBlueprint() : ModelManager_1
            .ModelManager.CreatureModel.GetEntityByPbDataId(this.PbDataId)
            ?.Entity
    }
}
class InterestItemPosition extends InterestItemBase {
    constructor() {
        super(...arguments), this.Type = 1, this.Position = Vector_1.Vector.Create()
    }
    GetLocation(t) {
        return t.DeepCopy(this.Position), !0
    }
    GetDebugInfo() {
        return `X: ${this.Position.X}, Y: ${this.Position.Y}, Z: ` + this.Position.Z
    }
}
class InterestConditionBase {
    constructor() {
        this.Type = 0
    }
    CheckCondition(t, e) {
        return !1
    }
}
InterestConditionBase.TmpVector1 = Vector_1.Vector.Create();
class InterestConditionAngle extends InterestConditionBase {
    constructor() {
        super(...arguments), this.Type = 0, this.MaxAngle = 0
    }
    CheckCondition(t, e) {
        t = t.GetComponent(1);
        return !!t && !!(e = this.wVs(e)) && (e.Subtraction(t.ActorLocationProxy, InterestConditionBase.TmpVector1),
            GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(t, InterestConditionBase.TmpVector1),
            InterestConditionBase.TmpVector1.Normalize(), MathUtils_1.MathUtils.GetAngleByVectorDot(
                InterestConditionBase.TmpVector1, t.ActorForwardProxy) < this.MaxAngle)
    }
    wVs(t) {
        switch (t.Type) {
            case 1:
                return t.Position;
            case 0:
                return (t.GetEntity()
                        ?.GetComponent(1))
                    ?.ActorLocationProxy;
            default:
                return
        }
    }
}
class InterestEvent {
    constructor(t) {
        this.OwnerEntity = void 0, this.OwnerController = void 0, this.Id = 0, this.Radius = 0, this.Target =
            void 0, this.Conditions = [], this.Action = void 0, this.IsEntered = !1, this.Id = ++InterestEvent.Yla,
            this.OwnerEntity = t;
        t = this.OwnerEntity.GetComponent(203);
        this.OwnerController = t.InterestEventController
    }
    GetPriority() {
        return this.Action.GetPriority(this.OwnerEntity, this.Target)
    }
    CheckCondition() {
        for (const t of this.Conditions)
            if (!t.CheckCondition(this.OwnerEntity, this.Target)) return !1;
        return !0
    }
    TryEnterRange() {
        this.IsEntered || (this.IsEntered = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50,
                "[InterestEvent] 触发兴趣事件", ["EntityId", this.OwnerEntity?.Id], ["Target", this.Target
                    ?.GetDebugInfo()
                ], ["Action", this.Action?.Type]), this.OwnerController.RegisterActiveEvent(this), this.Action
            ?.OnEnter(this.OwnerEntity, this.Target))
    }
    TryLeaveRange() {
        this.IsEntered && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "[InterestEvent] 结束兴趣事件", [
                "EntityId", this.OwnerEntity?.Id
            ], ["Target", this.Target?.GetDebugInfo()], ["Action", this.Action?.Type]), this.Action?.OnLeave(
                this.OwnerEntity, this.Target), this.OwnerController.UnRegisterActiveEvent(this), this
            .IsEntered = !1)
    }
}
InterestEvent.Yla = 0;
class NpcInterestEventController {
    constructor(t) {
        this.Entity = void 0, this.ActorComp = void 0, this.ExternalEntityListener = new Map, this
            .ExternalPositionListener = new Set, this.ExternalEventMap = new Map, this.CurActiveEvents = new Set,
            this.CurActiveExclusiveEvents = new Map, this.InterestEventMap = new Map, this.IntervalTime = 0, this
            .SensoryRange = 0, this.TmpHandles = [], this.TmpVector1 = Vector_1.Vector.Create(), this.Entity = t,
            this.ActorComp = this.Entity.GetComponent(1)
    }
    Init() {
        return this.SensoryRange = 0, this.IntervalTime = 0, this.InitExternalLookAtInterestEvents(), !0
    }
    Tick(t) {
        this.SensoryRange && this.InterestEventMap.size && (this.IntervalTime += t, this.IntervalTime <
            TICK_INTERVAL_TIME || (this.IntervalTime = 0, this.HandleExternalOldEvents(this.ActorComp
                .ActorLocationProxy), this.HandleExternalNewEvents(this.ActorComp.ActorLocationProxy)))
    }
    HandleExternalOldEvents(t) {
        for (const r of this.CurActiveEvents) {
            var e = this.InterestEventMap.get(r),
                s = e.Radius,
                s = s * s,
                i = (e.Target.GetLocation(this.TmpVector1), Vector_1.Vector.DistSquared(this.TmpVector1, t));
            (s < i || !e.CheckCondition()) && e.TryLeaveRange()
        }
    }
    HandleExternalNewEvents(t) {
        this.ExternalEntityListener.size && (ModelManager_1.ModelManager.CreatureModel
                .GetEntitiesInRangeWithLocation(this.ActorComp.ActorLocationProxy, this.SensoryRange, 511, this
                    .TmpHandles), this.HandleExternalNewEntitiesEvents(this.TmpHandles, t, this.Entity.Id)), this
            .ExternalPositionListener.size && this.HandleExternalNewPositionsEvents(t)
    }
    HandleExternalNewEntitiesEvents(t, e, s) {
        for (const l of t) {
            var i = l.Id,
                r = l.Entity?.GetComponent(1),
                n = (l.Entity?.GetComponent(3))
                ?.IsRoleAndCtrlByMe ? -1 : l.PbDataId;
            if (l?.Entity?.Active && r && i !== s && this.ExternalEntityListener.has(n)) {
                var o = Vector_1.Vector.DistSquared(r.ActorLocationProxy, e);
                for (const I of this.ExternalEntityListener.get(n))
                    if (!this.CurActiveEvents.has(I)) {
                        let t = !0;
                        var h = this.InterestEventMap.get(I),
                            a = this.CurActiveExclusiveEvents.get(h.Action.Type),
                            c = (h.Action.IsExclusive && a && (a = this.InterestEventMap.get(a), c = h
                            .GetPriority(), a = a.GetPriority(), t = c < a), h.Radius);
                        !t || c * c < o || !h.CheckCondition() || (a = this.CurActiveExclusiveEvents.get(h.Action
                                .Type), this.InterestEventMap.get(a ?? 0)
                            ?.TryLeaveRange(), h.TryEnterRange())
                    }
            }
        }
    }
    HandleExternalNewPositionsEvents(e) {
        for (const o of this.ExternalPositionListener)
            if (!this.CurActiveEvents.has(o)) {
                let t = !0;
                var s = this.InterestEventMap.get(o),
                    i = this.CurActiveExclusiveEvents.get(s.Action.Type),
                    r = (s.Action.IsExclusive && i && (i = this.InterestEventMap.get(i), r = s.GetPriority(), i = i
                        .GetPriority(), t = r < i), s.Radius),
                    i = r * r,
                    n = (s.Target.GetLocation(this.TmpVector1), Vector_1.Vector.DistSquared(this.TmpVector1, e));
                !t || i < n || !s.CheckCondition() || (i = this.CurActiveExclusiveEvents.get(s.Action.Type), this
                    .InterestEventMap.get(i ?? 0)
                    ?.TryLeaveRange(), s.TryEnterRange())
            }
    }
    RegisterActiveEvent(t) {
        this.CurActiveEvents.has(t.Id) ? Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 50,
            "[NpcInterestEventController] 重复注册活跃事件", ["PbDataId", this.ActorComp?.CreatureData.GetPbDataId()], [
                "EventId", t.Id
            ], ["Target", t.Target?.GetDebugInfo()], ["ActionType", t.Action?.Type]) : (t.Action.IsExclusive &&
            this.RegisterActiveExclusiveEvent(t), this.CurActiveEvents.add(t.Id))
    }
    RegisterActiveExclusiveEvent(t) {
        this.CurActiveExclusiveEvents.get(t.Action.Type) === t.Id ? Log_1.Log.CheckError() && Log_1.Log.Error("NPC",
            50, "[NpcInterestEventController] 重复注册独占事件", ["PbDataId", this.ActorComp?.CreatureData
            .GetPbDataId()], ["EventId", t.Id], ["Target", t.Target?.GetDebugInfo()], ["ActionType", t.Action
                ?.Type
            ]) : this.CurActiveExclusiveEvents.set(t.Action.Type, t.Id)
    }
    UnRegisterActiveEvent(t) {
        this.CurActiveEvents.has(t.Id) ? (t.Action.IsExclusive && this.UnRegisterActiveExclusiveEvent(t), this
            .CurActiveEvents.delete(t.Id)) : Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 50,
            "[NpcInterestEventController] 尝试注销活跃事件失败", ["PbDataId", this.ActorComp?.CreatureData.GetPbDataId()],
            ["EventId", t.Id], ["Target", t.Target?.GetDebugInfo()], ["ActionType", t.Action?.Type])
    }
    UnRegisterActiveExclusiveEvent(t) {
        var e = this.CurActiveExclusiveEvents.get(t.Action.Type);
        e !== t.Id ? (e = this.InterestEventMap.get(e ?? 0), Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 50,
            "[NpcInterestEventController] 尝试注销其他独占事件", ["PbDataId", this.ActorComp?.CreatureData
                .GetPbDataId()
            ], ["Target", t.Target?.GetDebugInfo()], ["ActionType", t.Action?.Type], ["OtherTarget", e
                ?.Target?.GetDebugInfo()
            ], ["OtherActionType", e?.Action?.Type])) : this.CurActiveExclusiveEvents.delete(t.Action.Type)
    }
    AddExternalInterestEvent(t, e) {
        let s = this.ExternalEventMap.get(t),
            i = (s || (s = [0, new Set], this.ExternalEventMap.set(t, s)), s[0]);
        for (const n of e) {
            let e = !0;
            if (s[1].add(n.Id), 0 === n.Target.Type) {
                var r = n.Target.PbDataId;
                let t = this.ExternalEntityListener.get(r);
                t || (t = new Set, this.ExternalEntityListener.set(r, t)), e = !t.has(n.Id), t.add(n.Id)
            } else 1 === n.Target.Type && (e = !this.ExternalPositionListener.has(n.Id), this
                .ExternalPositionListener.add(n.Id));
            e && (this.InterestEventMap.set(n.Id, n), i = Math.max(i, n.Radius))
        }
        s[0] = i, this.SensoryRange = Math.max(this.SensoryRange, i)
    }
    RemoveExternalInterestEvent(e) {
        var s = this.ExternalEventMap.get(e);
        if (s) {
            for (const h of s[1]) {
                var i, r, n = this.InterestEventMap.get(h);
                n.TryLeaveRange(), 0 === n.Target.Type ? (i = n.Target.PbDataId, (r = this.ExternalEntityListener
                            .get(i))
                        .delete(h), r.size || this.ExternalEntityListener.delete(i)) : 1 === n.Target.Type && this
                    .ExternalPositionListener.delete(h), this.InterestEventMap.delete(h)
            }
            this.ExternalEventMap.delete(e);
            let t = 0;
            for (var [, o] of this.ExternalEventMap) t = Math.max(o[0], t);
            this.SensoryRange = t
        }
    }
    InitExternalLookAtInterestEvents() {
        this.InitExternalLookAtInterestEventsFromEntityData(), this.InitExternalLookAtInterestEventsFromCache()
    }
    InitExternalLookAtInterestEventsFromEntityData() {
        var t = this.ActorComp.CreatureData.GetPbEntityInitData();
        if (t) {
            t = (0, IComponent_1.getComponent)(t.ComponentsData, "NpcPerformComponent");
            if (t?.ShowOnStandby?.LookAtConfigs?.length) {
                var e = [];
                for (const i of t.ShowOnStandby.LookAtConfigs) {
                    var s = {
                        TargetPbDataId: 0,
                        TargetPosition: Vector_1.Vector.Create(),
                        MaxAngle: 180,
                        MaxDistance: 0
                    };
                    "Position" === i.Target.Type ? s.TargetPosition.FromConfigVector(i.Target.Position) :
                        "Player" === i.Target.Type ? s.TargetPbDataId = -1 : "Entity" === i.Target.Type && (s
                            .TargetPbDataId = i.Target.EntityId), s.MaxAngle = i.MaxAngle, s.MaxDistance = i
                        .MaxDistance, e.push(s)
                }
                this.AddExternalLookAtInterestEvents({
                    Key: "STANDBY_CONFIG_LOOKAT",
                    PbDataIds: [this.ActorComp.CreatureData.GetPbDataId()],
                    Params: e
                })
            }
        }
    }
    InitExternalLookAtInterestEventsFromCache() {
        var t = this.ActorComp.CreatureData.GetPbDataId(),
            t = ControllerHolder_1.ControllerHolder.NpcPerformController.EntityLookAtCacheForId.get(t);
        if (t)
            for (const s of t) {
                var e = ControllerHolder_1.ControllerHolder.NpcPerformController.EntityLookAtCacheForKey.get(s);
                this.ExternalEventMap.has(e.Key) || this.AddExternalLookAtInterestEvents(e)
            }
    }
    AddExternalLookAtInterestEvents(t) {
        var e = [];
        for (const r of t.Params) {
            let t = void 0;
            0 === r.TargetPbDataId ? (t = new InterestItemPosition)
                .Position.DeepCopy(r.TargetPosition) : (t = new InterestItemEntity)
                .PbDataId = r.TargetPbDataId;
            var s = new InterestActionLookAt,
                i = new InterestEvent(this.Entity);
            i.Radius = Number(r.MaxDistance), i.Target = t, i.Action = s, r.MaxAngle < 180 && ((s =
                    new InterestConditionAngle)
                .MaxAngle = Number(r.MaxAngle), i.Conditions.push(s)), e.push(i)
        }
        this.AddExternalInterestEvent(t.Key, e)
    }
}
exports.NpcInterestEventController = NpcInterestEventController;
//# sourceMappingURL=NpcInterestEventController.js.map
