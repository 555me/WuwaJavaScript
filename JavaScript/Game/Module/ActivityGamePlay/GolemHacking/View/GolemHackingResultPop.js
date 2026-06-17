"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingResultPop = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
class GolemHackingResultPop extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CloseCallback = void 0, this.IsSuccess = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        var s = this.OpenParam,
            s = (this.CloseCallback = s.CloseCallback, this.IsSuccess = s.IsSuccess, this.IsSuccess ?
                "Success" : "Fail");
        this.UiViewSequence.StartSequenceName = s, this.GetText(0)
            ?.ShowTextNew(this.IsSuccess ? "IntrusionProtocol_SucceedTips" : "IntrusionProtocol_FailTips")
    }
    OnFinishShow() {
        this.CloseMe(() => {
            this.CloseCallback && this.CloseCallback()
        })
    }
}
exports.GolemHackingResultPop = GolemHackingResultPop;
//# sourceMappingURL=GolemHackingResultPop.js.map
