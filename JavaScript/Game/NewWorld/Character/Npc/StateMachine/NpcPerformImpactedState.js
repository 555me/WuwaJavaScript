"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NpcPerformImpactedState = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    NpcPerformBaseState_1 = require("./NpcPerformBaseState");
class NpcPerformImpactedState extends NpcPerformBaseState_1.NpcPerformBaseState {
    OnEnter(e) {
        var t = this.Owner.Entity.GetComponent(203);
        t?.IsMontagePlaying() && t.StopPerformMontage(3, {
            Method: 0,
            BlendOutTime: 0
        }), EventSystem_1.EventSystem.EmitWithTarget(this.Owner, EventDefine_1.EEventName
            .OnNpcBeenImpactedStart)
    }
    OnExit(e) {
        EventSystem_1.EventSystem.EmitWithTarget(this.Owner, EventDefine_1.EEventName.OnNpcBeenImpactedEnd)
    }
}
exports.NpcPerformImpactedState = NpcPerformImpactedState;
//# sourceMappingURL=NpcPerformImpactedState.js.map
