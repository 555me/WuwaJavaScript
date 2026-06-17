"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegressBpLevelUpTipsView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
class RegressBpLevelUpTipsView extends UiViewBase_1.UiViewBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    OnStart() {
        var e = this.OpenParam;
        void 0 === e || void 0 === e.PrevLevel ? (this.GetItem(2)
            ?.SetUIActive(!1), this.GetText(3)
            ?.SetUIActive(!0)) : (this.GetItem(2)
            ?.SetUIActive(!0), this.GetText(3)
            ?.SetUIActive(!1), this.GetText(0)
            ?.SetText(e.PrevLevel?.toString() ?? ""), this.GetText(1)
            ?.SetText(e.CurLevel?.toString() ?? "")), TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.CloseMe()
        }, 2e3)
    }
}
exports.RegressBpLevelUpTipsView = RegressBpLevelUpTipsView;
//# sourceMappingURL=RegressBpLevelUpTipsView.js.map
