"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRefineMainAttributeItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class VisionRefineMainAttributeItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UITexture]
        ]
    }
    Refresh(t, e, i) {
        this.GetText(0)
            ?.ShowTextNew(t.NameTextId), this.GetText(1)
            ?.SetText(t.NumberText ?? ""), this.SetTextureByPath(t.IconPath ?? "", this.GetTexture(2))
    }
}
exports.VisionRefineMainAttributeItem = VisionRefineMainAttributeItem;
//# sourceMappingURL=VisionRefineMainAttributeItem.js.map
