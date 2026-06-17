"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationRoleDragStateItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class FormationRoleDragStateItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UISprite]
        ]
    }
    GetCanChangeAlpha() {
        return this.GetItem(2)
            .GetAlpha()
    }
    SetBarFill(e) {
        this.GetItem(3)
            .SetUIActive(0 < e), this.GetSprite(4)
            .SetFillAmount(e)
    }
}
exports.FormationRoleDragStateItem = FormationRoleDragStateItem;
//# sourceMappingURL=FormationRoleDragStateItem.js.map
