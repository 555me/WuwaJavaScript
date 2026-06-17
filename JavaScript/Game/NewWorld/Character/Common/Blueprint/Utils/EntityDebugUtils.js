"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EntityDebugUtils = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    Global_1 = require("../../../../../Global"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    SceneItemActorComponent_1 = require("../../../../SceneItem/SceneItemActorComponent"),
    AnimalStateMachineComponent_1 = require("../../../Animal/Component/AnimalStateMachineComponent");
class EntityDebugUtils {
    static GetDebugEntityNameList() {
        return this.$Ko || (this.$Ko = UE.NewArray(UE.BuiltinString), this.YKo = new Map, this.JKo = new Map), this
            .zKo(), this.$Ko
    }
    static zKo() {
        this.$Ko.Empty(), this.YKo.clear(), this.JKo.clear();
        var t = [],
            e = Global_1.Global.BaseCharacter.CharacterActorComponent;
        if (ModelManager_1.ModelManager?.GameModeModel?.WorldDone) {
            for (const a of ModelManager_1.ModelManager.CreatureModel.GetAllEntities())
                if (a && a.Entity.Active && a.Entity !== e.Entity) {
                    var n = a.Entity.GetComponent(0),
                        r = n?.GetEntityType();
                    if (r) switch (r) {
                        case Protocol_1.Aki.Protocol.kks.Proto_Npc:
                        case Protocol_1.Aki.Protocol.kks.Proto_Monster:
                        case Protocol_1.Aki.Protocol.kks.Proto_SceneItem:
                        case Protocol_1.Aki.Protocol.kks.HI_:
                        case Protocol_1.Aki.Protocol.kks.Proto_Custom:
                        case Protocol_1.Aki.Protocol.kks.Proto_Animal:
                            var i = Vector_1.Vector.Create(),
                                i = ((ControllerHolder_1.ControllerHolder.CharacterController.GetActorComponent(
                                            a)
                                        ?.ActorLocationProxy ?? Vector_1.Vector.Create(n.GetLocation()))
                                    .Subtraction(e.ActorLocationProxy, i), i.SizeSquared());
                            t.push({
                                Entity: a.Entity,
                                Distance: i
                            })
                    }
                } t.sort((t, e) => t.Distance - e.Distance), t.forEach(t => {
                this.ZKo(t.Entity)
            })
        }
    }
    static ZKo(t) {
        var e = t.GetComponent(1),
            n = t.GetComponent(0),
            e = `[${n?.GetPbDataId()??"?"}] ` + (e?.Owner?.GetName() ?? "?");
        e += ` (${t.GetComponent(131)?.PawnName??n?.GetBaseInfo()?.TidName??"无名字"})`, this.$Ko.Add(e), this.YKo.set(
            e, t.Id), this.JKo.set(t.Id, e)
    }
    static GetSelectedEntityId(t) {
        return t && this.YKo && this.YKo.get(t) || 0
    }
    static GetDebugBaseInfo(t) {
        var e = EntitySystem_1.EntitySystem.Get(t);
        if (!e) return "无";
        var n = e.GetComponent(0);
        if (!n) return "无";
        if (!e?.IsInit) return "实体尚未完成Init";
        var r = e.GetComponent(1),
            i = e.GetComponent(131),
            a = e.GameBudgetManagedToken ? cpp_1.FKuroGameBudgetAllocatorInterface.GetGameBudgetDebugString(e
                .GameBudgetManagedToken) : "Null",
            o = n.GetOwnerIncId(),
            o = ModelManager_1.ModelManager.CreatureModel?.GetPbDataIdByEntity(ModelManager_1.ModelManager
                .CreatureModel?.GetEntity(o));
        let s = "Name: " + (i?.PawnName ?? "无名字");
        s = (s = (s = (s = (s = (s = (s += "\t\t") + "TidName: " + (n.GetBaseInfo()
                        ?.TidName ?? "无名字") + "\t\t") + "EntityId: " + t + "\t\t") + "PbDataId: " + n
                    .GetPbDataId() + "\t\t") + "CreatureDataId: " + n.GetCreatureDataId() + "\t\t") + "ModelId: " +
                n.GetModelId() + "\t\t") + "OwnerPbDataId: " + o + "\t\t", r instanceof SceneItemActorComponent_1
            .SceneItemActorComponent && (s += "SceneInteractActorState: " + r.GetInteractionMainActor()
                ?.GetCurrentState()), s = (s = (s += "\n\n") + `GameBudgetToken: ${e.GameBudgetManagedToken}
`) + `GameBudgetInfo:
${a} ` + "\n\n";
        var i = e.GetComponent(144),
            o = (i && (s = s + (`SceneItemAttributeId:
` + i.AttributeIdSet) + "\n\n"), s = (s += "EntityTag: \n") + this.GetEntityCommonTagDebugString(t) + "\n\n", e
                .GetComponent(93)),
            a = (o && (s = (s = (s = (s = (s = (s += `范围组件内实体(客户端)列表: 
`) + this.GetInRangeLocalEntityListDebugString(t)) + "\n\n" + `范围组件内Actor(客户端)列表: 
`) + this.GetInRangeActorListDebugString(t)) + "\n\n" + `范围组件内实体(服务端)列表: 
`) + this.GetInRangeOnlineEntityListDebugString(t) + "\n\n"), e.GetComponent(135)),
            i = (a && (s = (s = (s = s + ("进入逻辑范围: " + a.IsInLogicRange) + "\t\t") + "LogicRange: " + a.LogicRange +
                "\t\t") + "PlayerDistance: " + a.PlayerDist + "\n\n"), e.GetComponent(144)),
            o = (i && (s = (s = (s += "SceneItem属性:\t\t") + "IsLocked: " + i.IsLocked + "\t\t") + "IsMoving: " + i
                .IsMoving + "\n\n"), e.GetComponent(170)),
            t = (o && (s = (s += "SceneItemManipulable属性:\t\t") + "State: " + o.GetState() + "\n\n"), e
                .GetComponent(213)),
            a = (t && (s = (s = s + ("启用交互: " + t.DebugInteractOpened) + "\t\t") + "定时器开启: " + t.DebugTimerRunning +
                "\n\n"), e.GetComponent(115)),
            i = (a && (s = (s = s + ("启用销毁: " + !!a.DeadActions) + "\t\t") + "耐久: " + n.GetDurabilityValue() +
                "\n\n"), e.GetComponent(16)),
            a = (i && (o = i.CurrentState(), t = AnimalStateMachineComponent_1.AnimalStateMachineComponent
                .GetTsState(o), s = s + (`动物状态: ${o}-` + AnimalStateMachineComponent_1
                    .AnimalStateMachineComponent.GetStateName(t)) + "\n\n"), n.GetInitLocation()),
            i = (a && (s = s + `初始位置: [${a.X.toFixed(2)}, ${a.Y.toFixed(2)}, ${a.Z.toFixed(2)}]` + "\n\n"), r
                ?.ActorLocationProxy),
            o = (i && (s = s + `当前位置: [${i.X.toFixed(2)}, ${i.Y.toFixed(2)}, ${i.Z.toFixed(2)}]` + "\n\n"), r
                ?.Owner),
            n = (o && (t = o?.D_GetVelocity(), s = (s +=
                    `Self Velocity: [${t.X.toFixed(2)}, ${t.Y.toFixed(2)}, ${t.Z.toFixed(2)}]`) + this.eQo(o) +
                "\n\n"), e.GetComponent(142)),
            a = (n && (s = (s += `SceneItemMove信息:
`) + n.GetDebugString() + "\n\n"), e.GetComponent(317)),
            i = (a && (s = (s += `Ai追逐信息:
`) + a.GetDebugString() + "\n\n"), e.GetComponent(136)),
            r = (i && (s = (s += `TimeScale信息:
`) + i.GetDebugString() + "\n\n"), e.GetComponent(349));
        return s = r ? (s += `日灵机关信息:
`) + r.GetDebugString() + "\n\n" : s
    }
    static eQo(t, n = 1) {
        let r = "";
        var e = (0, puerts_1.$ref)(UE.NewArray(UE.Actor)),
            i = (t.GetAttachedActors(e, !0), (0, puerts_1.$unref)(e));
        for (let e = 0; e < i.Num(); e++) {
            var a = i.Get(e),
                o = a.D_GetVelocity();
            r += "\n";
            let t = n;
            for (; 0 < t--;) r += "\t\t";
            r = (r = (r += `[${UE.KismetSystemLibrary.GetDisplayName(a)}] Velocity: `) +
                `[${o.X}, ${o.Y}, ${o.Z}]`) + this.eQo(a, n + 1)
        }
        return r
    }
    static GetInteractionDebugInfos(t) {
        t = EntitySystem_1.EntitySystem.Get(t);
        if (!t) return "无";
        let e = "";
        var n = t.GetComponent(135),
            n = (n && (e += n.GetDebugString()), t.GetComponent(133)),
            n = (n && (e += n.GetDebugString()), e += "\n", t.GetComponent(213));
        return n && (t = n.GetInteractController()) ? e + t.GetInteractionDebugInfos() : e
    }
    static GetEntityCommonTagDebugString(t) {
        t = EntitySystem_1.EntitySystem.Get(t);
        if (!t) return "无";
        let e = t.GetComponent(221)
            ?.GetTagDebugStrings()
            ?.trim();
        return e = e && 0 !== e.length ? e : "无"
    }
    static GetInRangeLocalEntityListDebugString(t) {
        var e = EntitySystem_1.EntitySystem.Get(t);
        if (!e) return "无";
        t = e.GetComponent(93)
            ?.GetEntitiesInRangeLocal();
        let n = "";
        if (t?.size) {
            for (var [, r] of t) {
                var i = r.Entity?.GetComponent(1),
                    r = r.Entity?.GetComponent(0),
                    i = `[${r?.GetPbDataId()??"?"}] ` + (i?.Owner?.GetName() ?? "?");
                i += ` (${e.GetComponent(131)?.PawnName??r?.GetBaseInfo()?.TidName??"无名字"})`, n += i + `
`
            }
            n = n.trimEnd()
        }
        return n = n && 0 !== n.length ? n : "无"
    }
    static GetInRangeOnlineEntityListDebugString(t) {
        var e = EntitySystem_1.EntitySystem.Get(t);
        if (!e) return "无";
        t = e.GetComponent(93)
            ?.GetEntitiesInRangeOnline();
        let n = "";
        if (t?.size) {
            for (var [, r] of t) {
                var i = r.Entity?.GetComponent(1),
                    r = r.Entity?.GetComponent(0),
                    i = `[${r?.GetPbDataId()??"?"}] ` + (i?.Owner?.GetName() ?? "?");
                i += ` (${e.GetComponent(131)?.PawnName??r?.GetBaseInfo()?.TidName??"无名字"})`, n += i + `
`
            }
            n = n.trimEnd()
        }
        return n = n && 0 !== n.length ? n : "无"
    }
    static GetInRangeActorListDebugString(t) {
        t = EntitySystem_1.EntitySystem.Get(t);
        if (!t) return "无";
        t = t.GetComponent(93)
            ?.GetActorsInRangeLocal();
        let e = "";
        if (t?.size) {
            for (const n of t) n?.IsValid() && (e += UE.KismetSystemLibrary.GetDisplayName(n) + `
`);
            e = e.trimEnd()
        }
        return e = e && 0 !== e.length ? e : "无"
    }
    static GetDebugEntityActor(t) {
        t = EntitySystem_1.EntitySystem.Get(t);
        if (t) {
            t = t.GetComponent(1);
            if (t) return t.Owner
        }
    }
    static GetDebugEntityName(t) {
        return this.JKo || EntityDebugUtils.GetDebugEntityNameList(), this.JKo.get(t)
    }
    static GetEntityPbDataId(t) {
        var t = EntitySystem_1.EntitySystem.Get(t);
        return (t = t && t.GetComponent(0)) ? t.GetPbDataId() : 0
    }
    static GetEntityTimeScale(t) {
        var t = EntitySystem_1.EntitySystem.Get(t);
        return (t = t && t.GetComponent(136)) ? t.CurrentTimeScale : -1
    }
    static SetEntityTimeScale(t, e) {
        var n, r = EntitySystem_1.EntitySystem.Get(t);
        r && (r = r.GetComponent(136)) && (void 0 !== (n = this.Hs1.get(t)) && (r.RemoveTimeScale(n), this.Hs1
            .delete(t)), n = r.SetTimeScale(1 / 0, e, void 0, 1 / 0, 0), this.Hs1.set(t, n))
    }
}(exports.EntityDebugUtils = EntityDebugUtils)
.Hs1 = new Map;
//# sourceMappingURL=EntityDebugUtils.js.map
