"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuaranteeActionStopGamepadShake = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Global_1 = require("../../../Global"),
    GuaranteeActionBase_1 = require("./GuaranteeActionBase");
class GuaranteeActionStopGamepadShake extends GuaranteeActionBase_1.GuaranteeActionBase {
    OnExecute(e) {
        e ? (Global_1.Global.CharacterController.StopKuroForceFeedback(e.GamepadShakeAsset, e.Tag), e
            .FeedbackComponent?.IsValid() && e.FeedbackComponent.Stop(), Log_1.Log.CheckInfo() && Log_1.Log
            .Info("LevelEvent", 87, "保底终止")) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
            "执行保底行为GuaranteeActionStopGamepadShake失败，参数错误")
    }
}
exports.GuaranteeActionStopGamepadShake = GuaranteeActionStopGamepadShake;
//# sourceMappingURL=GuaranteeActionStopGamepadShake.js.map
