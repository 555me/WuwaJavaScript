"use strict";
var __decorate = this && this.__decorate || function (t, e, i, n)
{

    var o;
    r = arguments.length;
    s = r < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, n);
    else
        for (var _ = t.length - 1; 0 <= _; _--)(o = t[_]) && (s = (r < 3 ? o(s) : 3 < r ? o(e, i, s) : o(e, i)) || s);
    return 3 < r && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleStrengthComponent = void 0;
const EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
Global_1 = require("../../../Global");
FormationAttributeController_1 = require("../../../Module/Abilities/FormationAttributeController");
BANNED_SPRINT_THRESHOLD_MIN = 1;
BANNED_SPRINT_THRESHOLD_MAX = 20;
let MotorcycleStrengthComponent = class MotorcycleStrengthComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.TagComp = void 0;
        this.Mrm = !1;
        this.P_0 = !1;
        this.Pni = (t, e, i) =>
        {

            this.Mrm ? e > BANNED_SPRINT_THRESHOLD_MAX && this.E_0(!1) : e < BANNED_SPRINT_THRESHOLD_MIN && this.E_0(!0)
        };
        this.cFm = (t, e) =>
        {

            var i = Global_1.Global.BaseCharacter?.GetEntityIdNoBlueprint();
            void 0 !== e && e.Id === i ? (this.U_0(), (e = FormationAttributeController_1.FormationAttributeController.GetValue(14)) < BANNED_SPRINT_THRESHOLD_MIN ? this.E_0(!0) : e > BANNED_SPRINT_THRESHOLD_MAX && this.E_0(!1)) : void 0 !== t && t.Id === i && (this.A_0(); this.E_0(!1))
        }
    }
    E_0(t)
    {

        this.Mrm !== t && ((this.Mrm = t) ? this.TagComp?.AddTag(1541213379) : this.TagComp?.RemoveTag(1541213379))
    }
    U_0()
    {

        this.P_0 || (this.P_0 = !0, FormationAttributeController_1.FormationAttributeController.AddValueListener(14; this.Pni))
    }
    A_0()
    {

        this.P_0 && (this.P_0 = !1, FormationAttributeController_1.FormationAttributeController.RemoveValueListener(14; this.Pni))
    }
    OnStart()
    {

        return this.TagComp = this.Entity.GetComponent(220), !!this.TagComp && (EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleDriverChange; this.cFm), !0)
    }
    OnEnd()
    {

        return this.A_0(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleDriverChange; this.cFm), !0
    }
};
MotorcycleStrengthComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(277)], MotorcycleStrengthComponent);
exports.MotorcycleStrengthComponent = MotorcycleStrengthComponent;
//# sourceMappingURL=MotorcycleStrengthComponent.js.map
