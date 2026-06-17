"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeekCardCostGrid = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class WeekCardCostGrid extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UITexture]
        ]
    }
    Refresh(t) {
        var i = this.GetText(0);
        i.SetUIActive(!StringUtils_1.StringUtils.IsEmpty(t.Tips)), StringUtils_1.StringUtils.IsEmpty(t.Tips) ||
            LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.Tips), this.GetText(1)
            .SetText(t.Count.toString()), this.SetItemIcon(this.GetTexture(2), t.ItemId)
    }
}
exports.WeekCardCostGrid = WeekCardCostGrid;
//# sourceMappingURL=WeekCardCostGrid.js.map
