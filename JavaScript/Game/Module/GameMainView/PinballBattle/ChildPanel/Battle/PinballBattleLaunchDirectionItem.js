"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleLaunchDirectionItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class PinballBattleLaunchDirectionItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetTexture(0)
            ?.SetUIActive(!1)
    }
}
exports.PinballBattleLaunchDirectionItem = PinballBattleLaunchDirectionItem;
//# sourceMappingURL=PinballBattleLaunchDirectionItem.js.map
