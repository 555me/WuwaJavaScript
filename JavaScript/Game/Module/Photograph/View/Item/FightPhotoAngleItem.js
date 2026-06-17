"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoAngleItem = void 0;
const UE = require("ue"),
    AutoAttachItem_1 = require("../../../AutoAttach/AutoAttachItem");
class FightPhotoAngleItem extends AutoAttachItem_1.AutoAttachItem {
    constructor() {
        super(...arguments), this.OnSelectCallback = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnRefreshItem(t) {
        var e;
        void 0 === t ? (this.GetItem(0)
            ?.SetUIActive(!0), this.GetItem(1)
            ?.SetUIActive(!1), this.GetItem(2)
            ?.SetUIActive(!1)) : (e = t % 10 == 0, t = 0 === t, this.GetItem(0)
            ?.SetUIActive(!e), this.GetItem(1)
            ?.SetUIActive(e), this.GetItem(2)
            ?.SetUIActive(t))
    }
    OnSelect() {
        var t = this.AllData?.[this.CurrentShowItemIndex];
        void 0 !== t && this.OnSelectCallback?.(t)
    }
    OnUnSelect() {}
    OnMoveItem() {}
}
exports.FightPhotoAngleItem = FightPhotoAngleItem;
//# sourceMappingURL=FightPhotoAngleItem.js.map
