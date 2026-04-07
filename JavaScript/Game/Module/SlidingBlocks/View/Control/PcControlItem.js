"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PcControlItem = void 0;
const UE = require("ue"),
    ControlItem_1 = require("./ControlItem");
class PcControlItem extends ControlItem_1.ControlItem {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.OnClimbBtnClick],
            [1, this.OnRotateBtnClick],
            [2, this.OnFallDownBtnClick]
        ]
    }
    async OnBeforeStartAsync() {}
}
exports.PcControlItem = PcControlItem;
//# sourceMappingURL=PcControlItem.js.map