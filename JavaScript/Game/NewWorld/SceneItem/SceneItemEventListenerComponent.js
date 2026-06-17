"use strict";
var SceneItemEventListenerComponent_1, __decorate = this && this.__decorate || function (e, t, n, i) {
    var s, o = arguments.length,
        r = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, n, i);
    else
        for (var a = e.length - 1; 0 <= a; a--)(s = e[a]) && (r = (o < 3 ? s(r) : 3 < o ? s(t, n, r) : s(t, n)) ||
            r);
    return 3 < o && r && Object.defineProperty(t, n, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemEventListenerComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    MechanismDefine_1 = require("../../Module/MechanismTimeline/MechanismDefine"),
    MechanismEventCenter_1 = require("../../Module/MechanismTimeline/MechanismEvent/MechanismEventCenter"),
    SERVER_DATA = "BXc";
let SceneItemEventListenerComponent = SceneItemEventListenerComponent_1 =
    class SceneItemEventListenerComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.Xte = void 0, this.n$t = void 0, this.u1t = void 0, this.Kjc = new WeakMap,
                this.Xjc = new Map, this.wNu = new Map, this.Yjc = new Map, this.zjc = new Map, this.Jjc = new Map,
                this.wDe = 0, this.RYc = BigInt(0), this.Zjc = (e, t) => {
                    t = this.e9c(t);
                    let n = this.Yjc.get(t);
                    n ? n.length = 0 : (n = [], this.Yjc.set(t, n))
                }, this.t9c = (e, t) => {
                    t = this.e9c(t);
                    this.i9c(t), this.r9c(t, e)
                }
        }
        OnInitData(e) {
            var t = e.GetParam(SceneItemEventListenerComponent_1)[0];
            this.wDe = e.PbDataId;
            for (const o of t.Events)
                if (o.SequenceEvents)
                    for (const r of o.SequenceEvents) {
                        var n = [],
                            i = new Map;
                        for (const a of r.EventCallbacks) {
                            var s = {
                                Info: a,
                                SeqGuid: r.SeqGuid
                            };
                            i.set(a.EventName, s), "AN" === a.Type && n.push(a)
                        }
                        this.Xjc.set(r.SeqPath, i), this.Jjc.set(r.SeqGuid, n)
                    }
            this.Xte = this.Entity.GetComponent(212), this.n$t = this.Entity.GetComponent(1), this.u1t = this.Entity
                .GetComponent(0);
            e = this.u1t?.ComponentDataMap.get(SERVER_DATA)
                ?.BXc;
            return e && (this.RYc = MathUtils_1.MathUtils.LongToBigInt(e._Vn)), !0
        }
        OnStart() {
            return EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                .OnSceneInteractionSequencePlay, this.Zjc), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                EventDefine_1.EEventName.OnSceneInteractionSequenceOver, this.t9c), !0
        }
        OnClear() {
            EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                .OnSceneInteractionSequencePlay, this.Zjc), EventSystem_1.EventSystem.RemoveWithTarget(this
                .Entity, EventDefine_1.EEventName.OnSceneInteractionSequenceOver, this.t9c);
            for (var [, e] of this.wNu)
                for (var [, t] of e) t.End(), t.Dispose();
            return this.Xjc.clear(), this.wNu.clear(), this.Yjc.clear(), this.zjc.clear(), this.Jjc.clear(), this
                .Xte = void 0, !(this.n$t = void 0)
        }
        i9c(e) {
            var t = this.wNu.get(e);
            if (t) {
                for (var [, n] of t) n.End(), n.Dispose();
                t.clear(), this.wNu.delete(e)
            }
        }
        r9c(e, t) {
            var n = this.Yjc.get(e);
            if (n) {
                var i = this.zjc.get(e);
                if (i) {
                    var s, o, r = this.Jjc.get(i);
                    if (r && 0 !== r.length)
                        for (const a of r) n.includes(a.EventName) || (o = {
                            Info: a,
                            SeqGuid: i
                        }, s = new MechanismDefine_1.MechanismEventLevelPrefabContext(this.wDe, t), (o =
                            this.o9c(e, o, 0, s)) && (o.Trigger(), n.push(a.EventName)))
                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                    "SceneItemEventListenerComponent.ExecuteMissingEventOnSeqOver:找不到Sequence的Guid", [
                        "PbDataId", this.wDe
                    ])
            }
        }
        GetPlayerId() {
            return this.u1t.GetPlayerId()
        }
        GetCreatureDataId() {
            return this.u1t.GetCreatureDataId()
        }
        ExecuteEvent(e, t, n, i, s) {
            var o = UE.KismetSystemLibrary.GetPathName(e.Sequence);
            if (StringUtils_1.StringUtils.IsBlank(o) || "None" === o) Log_1.Log.CheckError() && Log_1.Log.Error(
                "SceneItem", 18, "SceneItemEventListenerComponent.ExecuteEvent:找不到SequencePath", ["pbDataId",
                    this.wDe
                ], ["eventType", t], ["eventName", n]);
            else {
                var r = this.Xjc.get(o)
                    ?.get(n);
                if (r) {
                    var a = r.Info;
                    if (t !== a.Action.Name) Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 18,
                        "SceneItemEventListenerComponent.ExecuteEvent:事件类型不相同，配置有误", ["pbDataId", this.wDe], [
                            "sequencePath", o
                        ], ["eventType", t], ["eventName", n]);
                    else if ("AN" === a.Type && 0 !== i) Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 18,
                        "SceneItemEventListenerComponent.ExecuteEvent:执行事件错误，事件配置中不为ANS", ["pbDataId", this
                        .wDe], ["sequencePath", o], ["eventType", t], ["eventName", n], ["executeType", i]);
                    else if ("ANS" === a.Type && 0 === i) Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 18,
                        "SceneItemEventListenerComponent.ExecuteEvent:执行事件错误，事件配置中不为AN", ["pbDataId", this.wDe],
                        ["sequencePath", o], ["eventType", t], ["eventName", n], ["executeType", i]);
                    else {
                        var v = this.e9c(e),
                            h = (this.zjc.set(v, r.SeqGuid), this.o9c(v, r, i, s));
                        if (h) {
                            switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 18,
                                    "SceneItemEventListenerComponent.ExecuteEvent:执行事件开始", ["pbDataId", this.wDe], [
                                        "sequencePath", o
                                    ], ["eventType", t], ["eventName", n], ["executeType", i]), i) {
                                case 0:
                                    h.Trigger(), this.Yjc.get(v)
                                        ?.push(n);
                                    break;
                                case 1:
                                    h.Start();
                                    break;
                                case 2:
                                    h.Tick();
                                    break;
                                case 3:
                                    h.End(), this.n9c(v, r, i)
                            }
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 18,
                                "SceneItemEventListenerComponent.ExecuteEvent:执行事件结束", ["pbDataId", this.wDe], [
                                    "sequencePath", o
                                ], ["eventType", t], ["eventName", n], ["executeType", i])
                        }
                    }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 18,
                    "SceneItemEventListenerComponent.ExecuteEvent:找不到事件配置", ["pbDataId", this.wDe], [
                        "sequencePath", o
                    ], ["eventType", t], ["eventName", n])
            }
        }
        e9c(e) {
            let t = this.Kjc.get(e);
            return t || (t = new WeakRef(e), this.Kjc.set(e, t)), t
        }
        o9c(n, i, e, s) {
            var o = i.Info.Action.Name,
                r = MechanismEventCenter_1.MechanismEventCenter.GetEventClass(o);
            if (r) {
                var a = MechanismEventCenter_1.MechanismEventCenter.GetEventIsServerAction(o);
                let t = void 0;
                switch (e) {
                    case 0:
                        t = new r(i, s, this, a);
                        break;
                    case 1: {
                        let e = this.wNu.get(n);
                        e || (e = new Map, this.wNu.set(n, e)), t = new r(i, s, this, a), e.set(i.Info.EventName,
                        t);
                        break
                    }
                    case 2:
                    case 3:
                        var v = this.wNu.get(n);
                        v ? t = v.get(i.Info.EventName) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent",
                            18, "SceneItemEventListenerComponent.GetEventObj,通过sequencePlayer获取EventStates失败", [
                                "PbDataId", this.wDe
                            ], ["sequence", i.SeqGuid])
                }
                return t
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                "SceneItemEventListenerComponent.GetEventObj,机关时间轴事件未定义", ["PbDataId", this.wDe], ["sequence", i
                    .SeqGuid
                ], ["eventType", o], ["eventName", i.Info.EventName])
        }
        n9c(e, t, n) {
            return 3 === n && ((n = this.wNu.get(e)) ? (e = n.get(t.Info.EventName)) ? (e.Dispose(), n.delete(t.Info
                .EventName)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                "SceneItemEventListenerComponent.DestroyEventObj,通过sequencePlayer获取EventObj失败", [
                    "PbDataId", this.wDe
                ], ["sequence", t.SeqGuid], ["eventType", t.Info.Action.Name], ["eventName", t.Info
                    .EventName
                ]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                "SceneItemEventListenerComponent.DestroyEventObj,通过sequencePlayer获取EventStates失败", [
                    "PbDataId", this.wDe
                ], ["sequence", t.SeqGuid], ["eventType", t.Info.Action.Name], ["eventName", t.Info
                    .EventName
                ]), !1))
        }
        AddTags(e) {
            for (const i of e) {
                var t, n = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(i);
                n && (t = `SceneItemEventListenerComponent_${this.wDe}_AddTag`, this.Xte?.AddServerTagByIdLocal(n
                    .TagId, t))
            }
        }
        RemoveTags(e) {
            for (const i of e) {
                var t, n = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(i);
                n && (t = `SceneItemEventListenerComponent_${this.wDe}_AddTag`, this.Xte?.RemoveServerTagByIdLocal(n
                    .TagId, t))
            }
        }
        CreateBullet(e, t) {
            var n = ControllerHolder_1.ControllerHolder.BulletController.GetSceneBulletOwner();
            return n?.IsInit ? ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(n
                    .Entity, e.BulletId.toString(), this.n$t?.ActorTransform, {}, this.RYc)
                ?.Id ?? 0 : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 17, "Bullet生成错误, 找不到场景子弹owner",
                    ["EntityID", this.Entity.Id]), 0)
        }
        DestroyBullet(e) {
            ControllerHolder_1.ControllerHolder.BulletController.DestroyBullet(e, !1)
        }
    };
SceneItemEventListenerComponent = SceneItemEventListenerComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(335)], SceneItemEventListenerComponent), exports.SceneItemEventListenerComponent =
    SceneItemEventListenerComponent;
//# sourceMappingURL=SceneItemEventListenerComponent.js.map
