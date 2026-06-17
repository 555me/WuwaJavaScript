"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridSubIconComponent = void 0;
const UE = require("ue"),
    MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridSubIconComponent extends MediumItemGridComponent_1.MediumItemGridComponent {
    GetResourceId() {
        return "UiItem_ItemAIcon"
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    OnRefresh(e) {
        var t = !!e;
        this.SetActive(t), t && this.SetTextureShowUntilLoaded(e, this.GetTexture(0))
    }
    GetLayoutLevel() {
        return 2
    }
}
exports.MediumItemGridSubIconComponent = MediumItemGridSubIconComponent;
//# sourceMappingURL=MediumItemGridSubIconComponent.js.map
