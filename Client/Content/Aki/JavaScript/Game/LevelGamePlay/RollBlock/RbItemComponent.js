"use strict";
var __decorate = this && this.__decorate || function(e, t, n, i) {
    var s, o = arguments.length,
        r = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, n, i);
    else
        for (var m = e.length - 1; 0 <= m; m--)(s = e[m]) && (r = (o < 3 ? s(r) : 3 < o ? s(t, n, r) : s(t, n)) || r);
    return 3 < o && r && Object.defineProperty(t, n, r), r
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
    RbBaseComponent_1 = require("./RbBaseComponent");
let RbItemComponent = class RbItemComponent extends RbBaseComponent_1.RbBaseComponent {
    constructor() {
        super(...arguments), this.EIe = void 0, this.Hte = void 0, this.rPm = void 0, this.OnStateChange = e => {
            this.rPm && this.rPm.OnStateChange(e)
        }
    }
    OnStart() {
        if (this.EIe = this.Entity.GetComponent(0), !this.EIe) return Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[RbItemComp] CreatureDataComp is null"), !1;
        if (this.Hte = this.Entity.GetComponent(212), !this.Hte) return Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[RbItemComp] ActorComp is null"), !1;
        var e = this.EIe?.RbItemInfo?.idf;
        if (e)
            for (const t of e) this.OccupiedCellIndex.push(new SceneItemJigsawBaseComponent_1.JigsawIndex(t.iPs, t.rPs));
        return !0
    }
    OnActualShow() {
        this.oPm()
    }
    oPm() {
        var e = this.EIe.RbItemInfo;
        e ? void 0 !== e.sPm && (this.rPm = new RbBreakableObstacleItemLogic_1.RbBreakableObstacleItemLogic(this), this.rPm.Start(e.sPm)) : Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31, "[RbItemComp] rbItemInfo is null", ["CreatureDataId", this.EIe.GetCreatureDataId()])
    }
    OnEnable() {
        EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this.OnStateChange) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this.OnStateChange), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChange, this.OnStateChange) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChange, this.OnStateChange), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChangeInSequence, this.OnStateChange) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChangeInSequence, this.OnStateChange)
    }
    OnDisable() {
        return this.rPm && (this.rPm.End(), this.rPm = void 0), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this.OnStateChange) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this.OnStateChange), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChange, this.OnStateChange) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChange, this.OnStateChange), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChangeInSequence, this.OnStateChange) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChangeInSequence, this.OnStateChange), !0
    }
    get ActorTransform() {
        return this.Hte.ActorTransform
    }
    get CreatureDataId() {
        return this.EIe.GetCreatureDataId()
    }
};
RbItemComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(331)], RbItemComponent), exports.RbItemComponent = RbItemComponent;
//# sourceMappingURL=RbItemComponent.js.map