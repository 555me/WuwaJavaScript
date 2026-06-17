"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchCurrencyItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager");
class FloroRanchCurrencyItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.qOu = void 0, this.eTt = () => {
            UiManager_1.UiManager.OpenView("FloroRanchCommonTipsView", {
                TipType: 1,
                CurrencyData: this.qOu,
                RemoveCallback: void 0,
                EntityData: void 0
            })
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITextureTransitionComponent],
            [2, UE.UIText],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.eTt]
        ]
    }
    SetCurrencyData(e) {
        this.qOu = e;
        e = this.GetTexture(0), this.SetTextureByPath(this.qOu.GetIconPath(), e, void 0, () => {
            this.ATt()
        }), e = this.qOu.GetAmount();
        this.GetText(2)
            .SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(e))
    }
    ATt() {
        var e = this.GetUiTextureTransitionComponent(1);
        e && e.SetAllStateTexture(this.GetTexture(0)
            .GetTexture())
    }
}
exports.FloroRanchCurrencyItem = FloroRanchCurrencyItem;
//# sourceMappingURL=FloroRanchCurrencyItem.js.map
