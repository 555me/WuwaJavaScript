"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballAttributeDetailItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballAttributeDetailItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.HasDesc = !1, this.vWC = t => {
            this.Data.IsExpanded = 1 === t, this.RefreshExpanded()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UISprite],
            [7, UE.UILayoutBase],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.vWC]
        ]
    }
    Refresh(t) {
        var i = (this.Data = t)
            .AttributeConfig,
            s = (this.SetTextureByPath(i.Icon, this.GetTexture(2)), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(3), i.Name), ModelManager_1.ModelManager.PinballModel
                .GetFormatAttributeValueString(i, t.AttributeValue));
        this.GetText(4)
            .SetText(s), this.GetSprite(1)
            .SetUIActive(t.IsBgShow), this.GetText(5)
            .SetUIActive(!1), this.HasDesc = !StringUtils_1.StringUtils.IsBlank(i.Desc), this.GetSprite(6)
            .SetUIActive(this.HasDesc), this.HasDesc && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), i
                .Desc), this.GetExtendToggle(0)
            .SetToggleState(t.IsExpanded ? 1 : 0), this.RefreshExpanded()
    }
    RefreshExpanded() {
        this.GetLayoutBase(7)
            .RootUIComp.SetUIActive(this.HasDesc && this.Data.IsExpanded)
    }
}
exports.PinballAttributeDetailItem = PinballAttributeDetailItem;
//# sourceMappingURL=PinballAttributeDetailItem.js.map
