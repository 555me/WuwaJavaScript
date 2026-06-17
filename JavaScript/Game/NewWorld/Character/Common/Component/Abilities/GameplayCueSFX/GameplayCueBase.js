"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueBase = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
class GameplayCueBase {
    constructor(t, e, s, i, h, n, a, o) {
        this.CueConfig = t, this.EntityHandle = e, this.ActorInternal = s, this.CueComp = i, this.IsInstant = h,
            this.BeginCallback = n, this.EndCallback = a, this.Instigator = o, this.BuffId = void 0, this
            .BuffHandleId = 0, this.CueHandleIds = new Set, this.IsActive = !1
    }
    OnInit() {}
    OnTick(t) {}
    OnCreate() {}
    OnDestroy() {}
    OnEnable() {}
    OnDisable() {}
    OnChangeBuffHandle(t, e) {}
    OnChangeRole(t) {
        this.EntityHandle = t, this.ActorInternal = t.Entity.GetComponent(3)
            .Actor, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 28, "GameplayCueBase.Cue特效换人", ["CueType",
                this.CueConfig.CueType
            ], ["CueId", this.CueConfig.Id], ["BuffId", this.BuffId], ["BuffHandleID", this.BuffHandleId], [
                "EntityId", this.EntityHandle.Id
            ], ["Name", this.ActorInternal.GetName()], ["Path", this.GetPath()])
    }
    static IsSingleInstance() {
        return !0
    }
    static Spawn(t) {
        var e = new this(t.CueConfig, t.EntityHandle, t.EntityHandle.Entity.GetComponent(1)
            .Owner, t.CueComp, t.Instant, t.BeginCallback, t.EndCallback, t.Instigator);
        return t.Buff && (e.BuffHandleId = t.Buff.Handle, e.BuffId = t.Buff.Id), e.OnInit(), e.Ofe(), e
    }
    Ofe() {
        this.IsActive || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 28, "GameplayCueBase.Cue特效开始", [
                "CueType", this.CueConfig.CueType
            ], ["CueId", this.CueConfig.Id], ["BuffId", this.BuffId], ["BuffHandleID", this.BuffHandleId], [
                "EntityId", this.EntityHandle.Id
            ], ["Name", this.ActorInternal.GetName()], ["Path", this.GetPath()]), this.IsActive = !0, this
            .OnCreate(), EventSystem_1.EventSystem.EmitWithTarget(this.EntityHandle, EventDefine_1.EEventName
                .CharGameplayCueChanged, !0, this.CueConfig.Id))
    }
    Destroy() {
        this.IsActive && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 28, "GameplayCueBase.Cue特效结束", [
                "CueType", this.CueConfig.CueType
            ], ["CueId", this.CueConfig.Id], ["BuffId", this.BuffId], ["BuffHandleID", this.BuffHandleId], [
                "EntityId", this.EntityHandle.Id
            ], ["Name", this.ActorInternal.GetName()], ["Path", this.GetPath()]), this.IsActive = !1, this
            .OnDestroy(), EventSystem_1.EventSystem.EmitWithTarget(this.EntityHandle, EventDefine_1.EEventName
                .CharGameplayCueChanged, !1, this.CueConfig.Id))
    }
    Tick(t) {
        this.IsActive && this.OnTick(t)
    }
    Add(t, e = 0) {
        this.CueHandleIds.add(t)
    }
    Remove(t) {
        this.CueHandleIds.delete(t)
    }
    ChangeBuffHandle(t) {
        var e;
        this.BuffHandleId !== t && (e = this.BuffHandleId, this.BuffHandleId = t, Log_1.Log.CheckDebug() && Log_1
            .Log.Debug("Battle", 85, "GameplayCueBase.Cue特效BuffHandle修改", ["CueType", this.CueConfig.CueType], [
                "CueId", this.CueConfig.Id
            ], ["BuffId", this.BuffId], ["preHandle", e], ["BuffHandleID", this.BuffHandleId], ["EntityId",
                this.EntityHandle.Id
            ], ["Name", this.ActorInternal.GetName()], ["Path", this.GetPath()]), this.OnChangeBuffHandle(e, t))
    }
    GetPath() {
        let t = void 0;
        var e = this.EntityHandle.Entity?.GetComponent(1);
        return (t = e ? e.GetReplaceEffect(this.CueConfig.Path) : t) || this.CueConfig.Path
    }
    GetActorComponent() {
        return this.EntityHandle.EntityType === Protocol_1.Aki.Protocol.kks.HI_ ? this.ActorInternal
            .VehicleActorComponent : this.ActorInternal.CharacterActorComponent
    }
}
exports.GameplayCueBase = GameplayCueBase;
//# sourceMappingURL=GameplayCueBase.js.map
