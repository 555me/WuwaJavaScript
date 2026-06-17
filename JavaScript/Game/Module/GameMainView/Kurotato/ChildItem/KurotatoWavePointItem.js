"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoWavePointItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class KurotatoWavePointItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    SetLightVisible(e) {
        this.GetSprite(0)
            .SetUIActive(e)
    }
}
exports.KurotatoWavePointItem = KurotatoWavePointItem;
//# sourceMappingURL=KurotatoWavePointItem.js.map
