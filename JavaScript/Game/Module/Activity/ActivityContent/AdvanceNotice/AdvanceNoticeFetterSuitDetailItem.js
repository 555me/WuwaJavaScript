"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdvanceNoticeFetterSuitDetailItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class AdvanceNoticeFetterSuitDetailItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(t, e, i) {
        t.TitleTextData.TextKey ? (this.GetText(0)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.TitleTextData.TextKey,
                    ...t.TitleTextData.Params)) : this.GetText(0)
            .SetUIActive(!1), t.DescTextData.TextKey ? (this.GetText(1)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.DescTextData.TextKey,
                    ...t.DescTextData.Params)) : this.GetText(1)
            .SetUIActive(!1)
    }
}
exports.AdvanceNoticeFetterSuitDetailItem = AdvanceNoticeFetterSuitDetailItem;
//# sourceMappingURL=AdvanceNoticeFetterSuitDetailItem.js.map
