"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurniturePresetGridItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FurniturePresetGridItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    Refresh(t) {
        this.Pe = t, this.Weg(), this.RefreshDetail()
    }
    Weg() {
        var t = this.Pe?.IsLock ?? !1,
            e = this.Pe?.IsFinished ?? !1;
        this.GetItem(1)
            ?.SetUIActive(t), this.GetItem(2)
            ?.SetUIActive(e)
    }
    RefreshDetail() {
        var t = this.Pe?.FurnitureConfig?.Name ?? "";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t)
    }
}
exports.FurniturePresetGridItem = FurniturePresetGridItem;
//# sourceMappingURL=FurniturePresetGridItem.js.map
