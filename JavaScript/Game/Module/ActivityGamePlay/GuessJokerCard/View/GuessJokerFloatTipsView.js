"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerFloatTipsView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GuessJokerUtils_1 = require("../GuessJokerUtils");
class GuessJokerFloatTipsView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Data = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        this.Data = this.OpenParam, this.Data && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), this.Data
            .TextId, ...this.Data.TextParam ?? []), this.UiViewSequence?.AddSequenceFinishEvent("Start",
            () => {
                TimerSystem_1.TimerSystem.Delay(() => {
                    this.CloseMe()
                }, GuessJokerUtils_1.GuessJokerUtils.GetJokerParamConfig(
                    "GuessJokerFloatTipTime"))
            }))
    }
}
exports.GuessJokerFloatTipsView = GuessJokerFloatTipsView;
//# sourceMappingURL=GuessJokerFloatTipsView.js.map
