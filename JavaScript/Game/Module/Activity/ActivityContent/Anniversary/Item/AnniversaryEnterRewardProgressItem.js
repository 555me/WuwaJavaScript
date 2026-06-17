"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryEnterRewardProgressItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class AnniversaryEnterRewardProgressItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(r, e, s) {
        var [t, i] = r.GetCurrentProgress(), t = (this.GetText(1)
            ?.SetText(t + "/" + i), ConfigManager_1.ConfigManager.ActivityConfig.GetActivityConfig(r
                ?.GetActivityId()));
        this.GetText(0)
            ?.ShowTextNew(t?.Title ?? "")
    }
}
exports.AnniversaryEnterRewardProgressItem = AnniversaryEnterRewardProgressItem;
//# sourceMappingURL=AnniversaryEnterRewardProgressItem.js.map
