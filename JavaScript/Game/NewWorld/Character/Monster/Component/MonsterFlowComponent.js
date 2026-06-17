"use strict";
var __decorate = this && this.__decorate || function (e, o, t, n) {
    var r, s = arguments.length,
        i = s < 3 ? o : null === n ? n = Object.getOwnPropertyDescriptor(o, t) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, o, t, n);
    else
        for (var l = e.length - 1; 0 <= l; l--)(r = e[l]) && (i = (s < 3 ? r(i) : 3 < s ? r(o, t, i) : r(o, t)) ||
            i);
    return 3 < s && i && Object.defineProperty(o, t, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterFlowComponent = void 0;
const RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    CharacterFlowComponent_1 = require("../../Common/Component/Flow/CharacterFlowComponent"),
    DynamicFlowController_1 = require("../../Common/Component/Flow/DynamicFlowController");
let MonsterFlowComponent = class MonsterFlowComponent extends CharacterFlowComponent_1.CharacterFlowComponent {
    constructor() {
        super(...arguments), this.Stn = void 0, this.I5r = void 0
    }
    OnStart() {
        return this.I5r = this.Entity.GetComponent(189), this.Stn = this.Entity.GetComponent(135), super
            .OnStart(), !0
    }
    InitFlowLogicRange(e, o, t) {
        return !!super.InitFlowLogicRange(e, o, t) && (this.Stn?.SetLogicRange(o ?? DynamicFlowController_1
            .DEFAULT_BUBBLE_LEAVE_RANGE), !0)
    }
    CheckCondition() {
        return !!super.CheckCondition() && !!this.Stn && (this.Stn.IsInLogicRange && !this.I5r
        .IsInFightState() || (this.ForceStopFlow(), !1))
    }
};
MonsterFlowComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(196)], MonsterFlowComponent), exports
    .MonsterFlowComponent = MonsterFlowComponent;
//# sourceMappingURL=MonsterFlowComponent.js.map
