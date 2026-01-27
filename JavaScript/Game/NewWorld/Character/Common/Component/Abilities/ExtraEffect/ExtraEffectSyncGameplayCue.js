"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SyncGameplayCue = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    ExtraEffectBase_1 = require("./ExtraEffectBase");
class SyncGameplayCue extends ExtraEffectBase_1.BuffEffect {
    constructor() {
        super(...arguments), this.f$o = void 0, this.aeu = void 0, this.Mvm = (e, t) => {
            e ? this.aeu?.AddCue(t) : this.aeu?.RemoveCue(t)
        }
    }
    OnExecute() {}
    OnCreated() {
        this.InstigatorEntity?.Valid && this.InstigatorEntityId !== this.OwnerEntity?.Id ? (this.f$o = this.InstigatorEntity, this.aeu = this.OwnerEntity?.GetComponent(238), EventSystem_1.EventSystem.AddWithTarget(this.f$o, EventDefine_1.EEventName.CharGameplayCueChanged, this.Mvm)) : CombatLog_1.CombatLog.Error("Skill", this.OwnerEntity, "SyncGameplayCue效果的双方不能是同一人", ["Buff", this.BuffId])
    }
    OnRemoved() {
        this.f$o && EventSystem_1.EventSystem.RemoveWithTarget(this.f$o, EventDefine_1.EEventName.CharGameplayCueChanged, this.Mvm)
    }
}
exports.SyncGameplayCue = SyncGameplayCue;
//# sourceMappingURL=ExtraEffectSyncGameplayCue.js.map