"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryEnterRewardProgressItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class AnniversaryEnterRewardProgressItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(r, e, s) {
        var [t, i] = r.GetCurrentProgress();
        this.GetText(1)?.SetText(t + "/" + i), this.GetText(0)?.SetText(r?.GetActivityData()?.GetTitle() ?? "")
    }
}
exports.AnniversaryEnterRewardProgressItem = AnniversaryEnterRewardProgressItem;
//# sourceMappingURL=AnniversaryEnterRewardProgressItem.js.map