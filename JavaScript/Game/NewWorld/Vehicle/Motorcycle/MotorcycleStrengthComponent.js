"use strict";
var __decorate = this && this.__decorate || function (t, e, o, r) {
    var n, i = arguments.length,
        s = i < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, o, r);
    else
        for (var l = t.length - 1; 0 <= l; l--)(n = t[l]) && (s = (i < 3 ? n(s) : 3 < i ? n(e, o, s) : n(e, o)) ||
            s);
    return 3 < i && s && Object.defineProperty(e, o, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleStrengthComponent = void 0;
const EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    FormationAttributeController_1 = require("../../../Module/Abilities/FormationAttributeController"),
    BANNED_SPRINT_THRESHOLD_MIN = 1,
    BANNED_SPRINT_THRESHOLD_MAX = 20;
let MotorcycleStrengthComponent = class MotorcycleStrengthComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.TagComp = void 0, this.IsCtrlByMe = !1, this.Mrm = !1, this.Pni = (t, e,
        o) => {
            this.Mrm ? e > BANNED_SPRINT_THRESHOLD_MAX && (this.Mrm = !1, this.TagComp?.RemoveTag(
                1541213379)) : e < BANNED_SPRINT_THRESHOLD_MIN && (this.Mrm = !0, this.TagComp?.AddTag(
                1541213379))
        }
    }
    OnStart() {
        var t;
        return this.TagComp = this.Entity.GetComponent(221), !!this.TagComp && (t = this.Entity.GetComponent(0),
            this.IsCtrlByMe = ModelManager_1.ModelManager.CreatureModel.GetPlayerId() === t?.GetPlayerId(),
            this.IsCtrlByMe && FormationAttributeController_1.FormationAttributeController.AddValueListener(
                14, this.Pni), !0)
    }
    OnEnd() {
        return this.IsCtrlByMe && FormationAttributeController_1.FormationAttributeController
            .RemoveValueListener(14, this.Pni), !0
    }
};
MotorcycleStrengthComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(278)],
    MotorcycleStrengthComponent), exports.MotorcycleStrengthComponent = MotorcycleStrengthComponent;
//# sourceMappingURL=MotorcycleStrengthComponent.js.map
