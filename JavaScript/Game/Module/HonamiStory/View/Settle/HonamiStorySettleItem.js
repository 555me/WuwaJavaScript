"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStorySettleItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class HonamiStorySettleItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(t, e, r) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Name), this.GetText(1)
            .SetText(t.Value)
    }
}
exports.HonamiStorySettleItem = HonamiStorySettleItem;
//# sourceMappingURL=HonamiStorySettleItem.js.map
