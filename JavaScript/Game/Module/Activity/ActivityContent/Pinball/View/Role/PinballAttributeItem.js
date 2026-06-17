"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballAttributeItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballAttributeItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UISprite]
        ]
    }
    Refresh(e) {
        this.SetTextureByPath(e.AttributeConfig.Icon, this.GetTexture(2)), LguiUtil_1.LguiUtil.SetLocalTextNew(
            this.GetText(0), e.AttributeConfig.Name);
        var t = ModelManager_1.ModelManager.PinballModel.GetFormatAttributeValueString(e.AttributeConfig, e
            .AttributeValue);
        this.GetText(1)
            .SetText(t), this.GetSprite(3)
            .SetUIActive(e.IsBgShow)
    }
}
exports.PinballAttributeItem = PinballAttributeItem;
//# sourceMappingURL=PinballAttributeItem.js.map
