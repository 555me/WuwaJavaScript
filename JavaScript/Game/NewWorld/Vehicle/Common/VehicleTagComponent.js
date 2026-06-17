"use strict";
var __decorate = this && this.__decorate || function (t, i, s, e) {
    var o, h = arguments.length,
        r = h < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, e);
    else
        for (var f = t.length - 1; 0 <= f; f--)(o = t[f]) && (r = (h < 3 ? o(r) : 3 < h ? o(i, s, r) : o(i, s)) ||
            r);
    return 3 < h && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleTagComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    BaseTagComponent_1 = require("../../Common/Component/BaseTagComponent");
let VehicleTagComponent = class VehicleTagComponent extends BaseTagComponent_1.BaseTagComponent {
    constructor() {
        super(...arguments), this.BaseActorComp = void 0, this.VehicleActorComp = void 0, this.PerformComp =
            void 0, this.VehicleBuffComp = void 0, this.PassengerTagMap = new Map, this.ListenedTags = new Set,
            this.DriverListenTags = new Set, this.DriverListenLoopLock = -1, this.VehicleTagChanged = (t,
            i) => {
                if (this.PerformComp?.Driver && !this.PerformComp?.PassengerInfoMap.get(this.PerformComp.Driver
                        .Id)
                    ?.IsLeaving) {
                    var s = this.VehicleToDriverTagIdMap.get(t);
                    if (s)
                        if (i)
                            for (const e of s) this.PerformComp.Driver.GetComponent(221)
                                ?.AddTag(e);
                        else
                            for (const o of s) this.PerformComp.Driver.GetComponent(221)
                                ?.RemoveTag(o);
                    s = this.VehicleToDriverBuffIdMap.get(t);
                    if (s)
                        if (i)
                            for (const h of s) this.PerformComp.Driver.GetComponent(226)
                                ?.AddBuff(h, {
                                    InstigatorId: this.BaseActorComp.CreatureData.GetCreatureDataId(),
                                    PreMessageId: this.VehicleBuffComp?.MotorContextId,
                                    Reason: "MotorTag.Buff"
                                });
                        else
                            for (const r of s) this.PerformComp.Driver.GetComponent(226)
                                ?.RemoveBuff(r, -1, "MotorTag.Buff")
                }
            }, this.OnEnterVehicle = t => {
                var i;
                if (t.PassengerEntity)
                    if (this.ListenDriverTagChange(t), this.PassengerTagMap.has(t.PassengerEntity)) i = t
                        .PassengerEntity.GetComponent(0)
                        ?.GetPbDataId(), Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 50,
                            "上次离开载具时Tag未清理", ["VehiclePbDataId", this.BaseActorComp?.CreatureData
                        .GetPbDataId()], ["PassengerId", i], ["Tags", this.PassengerTagMap.get(t
                                .PassengerEntity)]), this.RemoveAllTagsForPassenger(t.PassengerEntity);
                    else if (this.PassengerTagMap.size || this.AddEnterVehicleTagsForVehicle(), this
                    .PassengerTagMap.set(t.PassengerEntity, new Set), this.AddEnterVehicleTagsForPassenger(t
                        .PassengerEntity), t.Seat === this.PerformComp?.DriverSeat) {
                    var s = t.PassengerEntity.GetComponent(221);
                    if (s)
                        for (var [e, o] of this.VehicleToDriverTagIdMap)
                            if (this.HasTag(e))
                                for (const n of o) s.AddTag(n);
                            else
                                for (const a of o) s.RemoveTag(a);
                    var h = t.PassengerEntity.GetComponent(226);
                    if (h)
                        for (var [r, f] of this.VehicleToDriverBuffIdMap)
                            if (this.HasTag(r))
                                for (const c of f) h.AddBuff(c, {
                                    InstigatorId: this.BaseActorComp.CreatureData.GetCreatureDataId(),
                                    PreMessageId: this.VehicleBuffComp?.MotorContextId,
                                    Reason: "MotorTag.Buff"
                                });
                            else
                                for (const v of f) h.RemoveBuff(v, -1, "MotorTag.Buff")
                }
            }, this.OnLeaveVehicle = t => {
                if (t.PassengerEntity) {
                    if (this.RemoveListenDriverTagChange(t), t.Seat === this.PerformComp?.DriverSeat) {
                        var i = t.PassengerEntity.GetComponent(221);
                        if (i)
                            for (var [, s] of this.VehicleToDriverTagIdMap)
                                for (const h of s) i.RemoveTag(h);
                        var e = t.PassengerEntity.GetComponent(226);
                        if (e)
                            for (var [, o] of this.VehicleToDriverBuffIdMap)
                                for (const r of o) e.RemoveBuff(r, -1, "MotorTag.Buff")
                    }
                    this.RemoveAllTagsForPassenger(t.PassengerEntity), this.PassengerTagMap.size || this
                        .RemoveEnterVehicleTagsForVehicle()
                }
            }, this.DriverTagChanged = (t, i) => {
                if (this.PerformComp?.Driver)
                    if (this.DriverListenLoopLock === Time_1.Time.Frame) Log_1.Log.CheckError() && Log_1.Log
                        .Error("Vehicle", 85, "在驾驶员传递Tag到载具tag循环", ["tagId", t], ["tagExist", i]);
                    else {
                        this.DriverListenLoopLock = Time_1.Time.Frame;
                        t = this.DriverToVehicleTagIdMap.get(t);
                        if (t)
                            if (i)
                                for (const s of t) this.AddTag(s);
                            else
                                for (const e of t) this.RemoveTag(e);
                        this.DriverListenLoopLock = -1
                    }
            }
    }
    get VehicleToDriverTagIdMap() {
        return this.PerformComp.Config.VehicleToDriverTagMap
    }
    get DriverToVehicleTagIdMap() {
        return this.PerformComp.Config.DriverToVehicleTagMap
    }
    get VehicleToDriverBuffIdMap() {
        return this.PerformComp.Config.VehicleToDriverBuffMap
    }
    OnStart() {
        return super.OnStart(), this.BaseActorComp = this.Entity.GetComponent(1), this.VehicleActorComp = this
            .Entity.GetComponent(251), this.PerformComp = this.Entity.GetComponent(250), this.VehicleBuffComp =
            this.Entity.GetComponent(261), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1
                .EEventName.OnVehicleBeenEntered, this.OnEnterVehicle), EventSystem_1.EventSystem.AddWithTarget(
                this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.OnLeaveVehicle), !0
    }
    OnActivate() {
        super.OnActivate();
        var t = this.PerformComp?.Config?.VehicleToDriverTagMap;
        if (t)
            for (var [i] of t) this.ListenedTags.has(i) || (this.AddTagAddOrRemoveListener(i, this
                .VehicleTagChanged), this.ListenedTags.add(i));
        t = this.PerformComp?.Config?.VehicleToDriverBuffMap;
        if (t)
            for (var [s] of t) this.ListenedTags.has(s) || (this.AddTagAddOrRemoveListener(s, this
                .VehicleTagChanged), this.ListenedTags.add(s));
        for (const e of this.ListenedTags) this.HasTag(e) && this.VehicleTagChanged(e, !0)
    }
    OnEnd() {
        for (const i of this.ListenedTags) this.RemoveTagAddOrRemoveListener(i, this.VehicleTagChanged);
        this.ListenedTags.clear();
        var t = this.PerformComp?.Driver?.GetComponent(221);
        if (t)
            for (const s of this.DriverListenTags) t.RemoveTagAddOrRemoveListener(s, this.DriverTagChanged);
        this.DriverListenTags.clear();
        for (const e of this.PassengerTagMap.keys()) this.RemoveAllTagsForPassenger(e);
        return super.OnEnd(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
            .OnVehicleBeenEntered, this.OnEnterVehicle), EventSystem_1.EventSystem.RemoveWithTarget(this
            .Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.OnLeaveVehicle), !0
    }
    OnClear() {
        return super.OnClear(), !0
    }
    AddEnterVehicleTagsForPassenger(t) {
        if (this.PerformComp?.Config)
            for (const i of this.PerformComp.Config.PassengerEnterTags) this.AddTagForPassenger(t, 1, i)
    }
    AddEnterVehicleTagsForVehicle() {
        if (this.PerformComp?.Config && 1 === this.PerformComp.PassengerInfoMap.size)
            for (const t of this.PerformComp.Config.VehicleEnterTags) this.AddTag(t)
    }
    RemoveEnterVehicleTagsForVehicle() {
        if (this.PerformComp?.Config && 1 === this.PerformComp.PassengerInfoMap.size)
            for (const t of this.PerformComp.Config.VehicleEnterTags) this.RemoveTag(t)
    }
    AddTagForPassenger(t, i, s) {
        t && this.PassengerTagMap.has(t) && (t.GetComponent(221)
            ?.TagContainer.AddExactTag(i, s), this.PassengerTagMap.get(t)
            .add(s))
    }
    RemoveTagForPassenger(t, i, s) {
        t && this.PassengerTagMap.get(t)
            ?.has(s) && (t.GetComponent(221)
                ?.TagContainer.RemoveExactTag(i, s), this.PassengerTagMap.get(t)
                .delete(s))
    }
    RemoveAllTagsForPassenger(t) {
        if (t) {
            const s = t.GetComponent(221);
            var i = this.PassengerTagMap.get(t);
            i && s && (i.forEach(t => {
                s.RemoveTag(t)
            }), this.PassengerTagMap.delete(t))
        }
    }
    ListenDriverTagChange(t) {
        if (t.IsDriver && t.PassengerEntity) {
            var i = t.PassengerEntity.GetComponent(221);
            if (i) {
                t = this.PerformComp?.Config?.DriverToVehicleTagMap;
                if (t)
                    for (var [s, e] of t)
                        if (this.DriverListenTags.has(s) || (i.AddTagAddOrRemoveListener(s, this
                                .DriverTagChanged), this.DriverListenTags.add(s)), i.HasTag(s))
                            for (const o of e) this.AddTag(o)
            }
        }
    }
    RemoveListenDriverTagChange(t) {
        if (t.IsDriver && t.PassengerEntity) {
            var i = t.PassengerEntity.GetComponent(221);
            if (i) {
                t = this.PerformComp?.Config?.DriverToVehicleTagMap;
                if (t)
                    for (var [s, e] of t) {
                        this.DriverListenTags.has(s) && (i.RemoveTagAddOrRemoveListener(s, this
                            .DriverTagChanged), this.DriverListenTags.delete(s));
                        for (const o of e) this.RemoveTag(o)
                    }
            }
        }
    }
};
VehicleTagComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(258)], VehicleTagComponent), exports
    .VehicleTagComponent = VehicleTagComponent;
//# sourceMappingURL=VehicleTagComponent.js.map
