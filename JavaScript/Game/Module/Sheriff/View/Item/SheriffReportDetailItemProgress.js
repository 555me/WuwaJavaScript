"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffReportDetailItemProgress = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class SheriffReportDetailItemProgress extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        this.GetText(0)
            ?.ShowTextNew(e.Title), this.GetText(1)
            ?.ShowTextNew(e.Context)
    }
}
exports.SheriffReportDetailItemProgress = SheriffReportDetailItemProgress;
//# sourceMappingURL=SheriffReportDetailItemProgress.js.map
