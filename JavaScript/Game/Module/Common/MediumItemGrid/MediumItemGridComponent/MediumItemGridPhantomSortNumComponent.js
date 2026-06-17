"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridPhantomSortNumComponent = void 0;
const UE = require("ue"),
    MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridPhantomSortNumComponent extends MediumItemGridComponent_1.MediumItemGridComponent {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    GetResourceId() {
        return "UiItem_ItemBSortNumA"
    }
    OnRefresh(e) {
        this.GetText(0)
            .SetText(e.toString()), this.SetActive(0 < e)
    }
}
exports.MediumItemGridPhantomSortNumComponent = MediumItemGridPhantomSortNumComponent;
//# sourceMappingURL=MediumItemGridPhantomSortNumComponent.js.map
