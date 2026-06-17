"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventTriggerGamepadShake = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventTriggerGamepadShake extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.$Cg = {}
    }
    ExecuteNew(e, r, t) {
        !e || StringUtils_1.StringUtils.IsBlank(e.KuroForceFeedbackEffect) ? Log_1.Log.CheckError() && Log_1.Log
            .Error("LevelEvent", 18, "执行行为LevelEventTriggerGamepadShake失败，参数错误") : ControllerHolder_1
            .ControllerHolder.GamepadController.TriggerGamepadShakeEvent(e, this.$Cg)
    }
    OnUpdateGuarantee() {
        var e = {
            Name: "StopGamepadShake",
            Params: this.$Cg
        };
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddGuaranteeAction, this.Type, this.BaseContext,
            e)
    }
}
exports.LevelEventTriggerGamepadShake = LevelEventTriggerGamepadShake;
//# sourceMappingURL=LevelEventTriggerGamepadShake.js.map
