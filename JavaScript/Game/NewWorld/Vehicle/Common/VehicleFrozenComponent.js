"use strict";
var __decorate = this && this.__decorate || function (e, t, n, o) {
    var s, i = arguments.length,
        r = i < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, n) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, n, o);
    else
        for (var h = e.length - 1; 0 <= h; h--)(s = e[h]) && (r = (i < 3 ? s(r) : 3 < i ? s(t, n, r) : s(t, n)) ||
            r);
    return 3 < i && r && Object.defineProperty(t, n, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleFrozenComponent = void 0;
const RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    CombatLog_1 = require("../../../Utils/CombatLog"),
    MonsterFrozenComponent_1 = require("../../Character/Monster/Entity/Component/MonsterFrozenComponent");
let VehicleFrozenComponent = class VehicleFrozenComponent extends MonsterFrozenComponent_1.MonsterFrozenComponent {
    constructor() {
        super(...arguments), this.VehiclePerformComponent = void 0, this.cFm = (e, t) => {
            e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharAfterFrozenChange,
                    this.OYm) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName
                    .CharAfterFrozenChange, this.OYm), t && !EventSystem_1.EventSystem.HasWithTarget(t,
                    EventDefine_1.EEventName.CharAfterFrozenChange, this.OYm) && EventSystem_1.EventSystem
                .AddWithTarget(t, EventDefine_1.EEventName.CharAfterFrozenChange, this.OYm), this
                .RefreshFrozen()
        }, this.OYm = () => {
            this.RefreshFrozen()
        }
    }
    OnStart() {
        return super.OnStart(), this.mSe(), this.VehiclePerformComponent = this.Entity.GetComponent(250), !0
    }
    OnEnd() {
        return super.OnEnd(), this.dSe(), !0
    }
    mSe() {
        EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleDriverChange,
            this.cFm) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
            .OnVehicleDriverChange, this.cFm)
    }
    dSe() {
        EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleDriverChange,
            this.cFm) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
            .OnVehicleDriverChange, this.cFm)
    }
    RefreshFrozen() {
        0 < this.FrozenLockSet.size || (this.VehiclePerformComponent?.Driver)
            ?.GetComponent(18)
            ?.IsFrozen() ? this.SetFrozen(!0) : this.SetFrozen(!1)
    }
};
VehicleFrozenComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(354)], VehicleFrozenComponent), exports
    .VehicleFrozenComponent = VehicleFrozenComponent;
//# sourceMappingURL=VehicleFrozenComponent.js.map
