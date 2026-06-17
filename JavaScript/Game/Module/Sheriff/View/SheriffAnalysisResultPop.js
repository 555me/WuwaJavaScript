"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffAnalysisResultPop = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class SheriffAnalysisResultPop extends UiViewBase_1.UiViewBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ], this.BtnBindInfo = []
    }
    OnStart() {
        var e = this.OpenParam;
        this.GetItem(0)
            .SetUIActive(e), this.GetItem(1)
            .SetUIActive(!e)
    }
    OnFinishShow() {
        this.CloseMe()
    }
}
exports.SheriffAnalysisResultPop = SheriffAnalysisResultPop;
//# sourceMappingURL=SheriffAnalysisResultPop.js.map
