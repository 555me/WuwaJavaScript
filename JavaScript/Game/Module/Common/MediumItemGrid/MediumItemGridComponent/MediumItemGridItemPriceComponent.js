"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridItemPriceComponent = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridItemPriceComponent extends MediumItemGridComponent_1.MediumItemGridComponent {
    GetResourceId() {
        return "UiItem_ItemDiscount"
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    OnRefresh(e) {
        e ? (this.SetPrice(e.CurPrice, e.OriginalPrice, e.CurrencyNotEnough), this.SetTexture(e.TexPath), this
            .SetActive(!0)) : this.SetActive(!1)
    }
    SetPrice(e, i, t) {
        if (void 0 !== i && e !== i) {
            const o = t ? "RogueInfoViewShopPriceWithDiscount_NE" : "RogueInfoViewShopPriceWithDiscount";
            void LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), o, e, i)
        } else {
            const o = t ? "RogueInfoViewShopPrice_NE" : "RogueInfoViewShopPrice";
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), o, e)
        }
    }
    SetTexture(e) {
        var i = this.GetTexture(0);
        i.SetUIActive(!1), StringUtils_1.StringUtils.IsEmpty(e) || this.SetTextureShowUntilLoaded(e, i)
    }
}
exports.MediumItemGridItemPriceComponent = MediumItemGridItemPriceComponent;
//# sourceMappingURL=MediumItemGridItemPriceComponent.js.map
