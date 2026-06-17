"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureGetWayButtonItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FurnitureGetWayButtonItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.i9i = () => {
            this.Pe?.JumpFunction?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.i9i]
        ]
    }
    Refresh(t) {
        this.Pe = t, this.Pe.NameTextId && (this.Pe.NameTextParams ? LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(1), this.Pe.NameTextId, ...this.Pe.NameTextParams) : LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), this.Pe.NameTextId))
    }
}
exports.FurnitureGetWayButtonItem = FurnitureGetWayButtonItem;
//# sourceMappingURL=FurnitureGetWayButtonItem.js.map
