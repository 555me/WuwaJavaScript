"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballLevelInfoStarItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballLevelInfoStarItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText]
        ]
    }
    Refresh(e, t, r) {
        var i = e.ConfigConditionDesc ?? "",
            s = e.ConfigTargetValue ?? 0;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i, s), this.GetSprite(0)
            ?.SetUIActive(e.Passed)
    }
}
exports.PinballLevelInfoStarItem = PinballLevelInfoStarItem;
//# sourceMappingURL=PinballLevelInfoStarItem.js.map
