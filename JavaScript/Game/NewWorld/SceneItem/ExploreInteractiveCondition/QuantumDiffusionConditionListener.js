"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuantumDiffusionConditionListener = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CustomConditionListener_1 = require("./CustomConditionListener");
class QuantumDiffusionConditionListener extends CustomConditionListener_1.CustomConditionListener {
    constructor() {
        super(...arguments), this.xrh = () => {
            this.OnConditionChange?.(this.CheckCondition())
        }
    }
    CheckCondition() {
        var e, t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
            t = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)
            ?.GetComponent(241);
        return !!t && !!(e = t.GetFollower())
            ?.IsInit && !!t.IsFollowerEnable() && (e.Entity.GetComponent(221)
                ?.HasTag(-377889495) ?? !1)
    }
    SetListenerEnable(e) {
        e ? this.Ore() : this.kre()
    }
    Ore() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh) ||
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh)
    }
    kre() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh)
    }
}
exports.QuantumDiffusionConditionListener = QuantumDiffusionConditionListener;
//# sourceMappingURL=QuantumDiffusionConditionListener.js.map
