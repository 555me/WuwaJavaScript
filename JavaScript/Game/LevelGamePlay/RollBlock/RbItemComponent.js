"use strict";
var __decorate = this && this.__decorate || function (e, t, i, n) {
    var s, o = arguments.length,
        r = o < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, n);
    else
        for (var m = e.length - 1; 0 <= m; m--)(s = e[m]) && (r = (o < 3 ? s(r) : 3 < o ? s(t, i, r) : s(t, i)) ||
            r);
    return 3 < o && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RbItemComponent = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    SceneItemJigsawBaseComponent_1 = require("../../NewWorld/SceneItem/Jigsaw/SceneItemJigsawBaseComponent"),
    RbBreakableObstacleItemLogic_1 = require("./ItemLogic/RbBreakableObstacleItemLogic"),
    RbLightBeamItemLogic_1 = require("./ItemLogic/RbLightBeamItemLogic"),
    RbBaseComponent_1 = require("./RbBaseComponent");
let RbItemComponent = class RbItemComponent extends RbBaseComponent_1.RbBaseComponent {
    constructor() {
        super(...arguments), this.EIe = void 0, this.vsg = void 0, this.RPm = void 0, this.OnStateChange =
        e => {
            this.RPm && this.RPm.OnStateChange(e)
        }
    }
    OnStart() {
        if (this.EIe = this.Entity.GetComponent(0), !this.EIe) return Log_1.Log.CheckError() && Log_1.Log.Error(
            "RollBlock", 31, "[RbItemComp] CreatureDataComp is null"), !1;
        if (this.vsg = this.Entity.GetComponent(218), !this.vsg) return Log_1.Log.CheckError() && Log_1.Log
            .Error("RollBlock", 31, "[RbItemComp] ActorCompInternal is null"), !1;
        var e = this.EIe?.RbItemInfo?.gff;
        if (e)
            for (const t of e) this.OccupiedCellIndex.push(new SceneItemJigsawBaseComponent_1.JigsawIndex(t.iPs,
                t.rPs));
        return !0
    }
    OnActualShow() {
        this.wPm()
    }
    wPm() {
        var e = this.EIe.RbItemInfo;
        e ? (void 0 !== e.DPm && (this.RPm = new RbBreakableObstacleItemLogic_1.RbBreakableObstacleItemLogic(
                this), this.RPm.Start(e.DPm)), void 0 !== e.rYf && (this.RPm = new RbLightBeamItemLogic_1
                .RbLightBeamItemLogic(this), this.RPm.Start(e.rYf))) : Log_1.Log.CheckError() && Log_1.Log
            .Error("RollBlock", 31, "[RbItemComp] rbItemInfo is null", ["CreatureDataId", this.EIe
                .GetCreatureDataId()
            ])
    }
    OnEnable() {
        EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange,
                this.OnStateChange) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1
                .EEventName.OnSceneItemStateChange, this.OnStateChange), EventSystem_1.EventSystem
            .HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChange, this
            .OnStateChange) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                .OnSceneItemStatePreChange, this.OnStateChange), EventSystem_1.EventSystem.HasWithTarget(this
                .Entity, EventDefine_1.EEventName.OnSceneItemStatePreChangeInSequence, this.OnStateChange) ||
            EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                .OnSceneItemStatePreChangeInSequence, this.OnStateChange)
    }
    OnDisable() {
        return this.RPm && (this.RPm.End(), this.RPm = void 0), EventSystem_1.EventSystem.HasWithTarget(this
                .Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this.OnStateChange) && EventSystem_1
            .EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this
                .OnStateChange), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName
                .OnSceneItemStatePreChange, this.OnStateChange) && EventSystem_1.EventSystem.RemoveWithTarget(
                this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChange, this.OnStateChange),
            EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName
                .OnSceneItemStatePreChangeInSequence, this.OnStateChange) && EventSystem_1.EventSystem
            .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChangeInSequence, this
                .OnStateChange), !0
    }
    UpdateRollBlockItem(e) {
        e ? (this.EIe.RbItemInfo = e, this.RPm && (void 0 !== e.DPm && this.RPm.OnRbItemUpdate(e.DPm),
                void 0 !== e.rYf) && this.RPm.OnRbItemUpdate(e.rYf)) : Log_1.Log.CheckError() && Log_1.Log
            .Error("RollBlock", 93, "[UpdateRollBlockItem] rbItemInfo is null", ["CreatureDataId", this.EIe
                .GetCreatureDataId()
            ])
    }
    get ActorTransform() {
        return this.vsg.ActorTransform
    }
    get CreatureDataId() {
        return this.EIe.GetCreatureDataId()
    }
    get ActorComp() {
        return this.vsg
    }
};
RbItemComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(342)], RbItemComponent), exports
    .RbItemComponent = RbItemComponent;
//# sourceMappingURL=RbItemComponent.js.map
