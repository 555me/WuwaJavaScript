"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchRoleDetailLockItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class DropCatchRoleDetailLockItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.NTt = () => {}, this.OnClicked = () => {
            this.NTt()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.OnClicked]
        ]
    }
    SetClicked(e) {
        this.NTt = e
    }
}
exports.DropCatchRoleDetailLockItem = DropCatchRoleDetailLockItem;
//# sourceMappingURL=DropCatchRoleDetailLockItem.js.map
