"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueCommandResultSettle = void 0;
const CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    SurvivorsRogueCommandBase_1 = require("./SurvivorsRogueCommandBase"),
    TIME_DEATH_DELAY = 3e3;
class SurvivorsRogueCommandResultSettle extends SurvivorsRogueCommandBase_1.SurvivorsRogueCommandBase {
    constructor() {
        super(...arguments), this.StepSize = 1
    }
    ToString() {
        return "[Settle] Reason: " + this.GetViewInfo()
            ?.x9n
    }
    OnUpdate() {}
    Back2Fore() {}
    Fore2Back() {}
    OnStartExecute() {
        var e;
        1 === this.GetViewInfo()
            ?.x9n ? (e = CommonParamById_1.configCommonParamById.GetIntConfig(
                "SurvivorsDeathDelaySettleTime") ?? TIME_DEATH_DELAY, UiLayer_1.UiLayer.SetShowMaskLayer(
                    "SurvivorsRogueSettleView.DelayOpen", !0), TimerSystem_1.TimerSystem.Delay(() => {
                    this.OpenView("SurvivorsRogueSettleView", !1), UiLayer_1.UiLayer.SetShowMaskLayer(
                        "SurvivorsRogueSettleView.DelayOpen", !1)
                }, e)) : this.OpenView("SurvivorsRogueSettleView", !1)
    }
    OnExecute() {}
    OnFinish() {}
    OnDelete() {}
    GetViewInfo() {
        return this.Data.KTd
    }
}
exports.SurvivorsRogueCommandResultSettle = SurvivorsRogueCommandResultSettle;
//# sourceMappingURL=SurvivorsRogueCommandResultSettle.js.map
