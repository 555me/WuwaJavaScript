"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemConvertTipsView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid");
class ItemConvertTipsView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.pDe = void 0, this.CGp = void 0, this.pGp = void 0, this.hRa = void 0, this
            .ZAt = void 0, this.p1l = () => {
                this.pDe.OnCancelCallBack?.(), this.CloseMe()
            }, this.xco = () => {
                this.pDe.OnConfirmCallBack?.(), this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.pDe = this.OpenParam, this.CGp = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.pGp =
            new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, await this.CGp.CreateThenShowByActorAsync(
                this.GetItem(1)
                .GetOwner()), await this.pGp.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.hRa = new ButtonItem_1.ButtonItem, await this.hRa.CreateThenShowByActorAsync(
                this.GetItem(3)
                .GetOwner()), this.ZAt = new ButtonItem_1.ButtonItem, await this.ZAt.CreateThenShowByActorAsync(
                this.GetItem(4)
                .GetOwner()), this.hRa.SetFunction(this.p1l), this.ZAt.SetFunction(this.xco), this.hRa
            .SetLocalTextNew("ConfirmBox_1_ButtonText_0"), this.ZAt.SetLocalTextNew("ConfirmBox_1_ButtonText_1")
    }
    OnBeforeShow() {
        this.Refresh(this.pDe)
    }
    Refresh(t) {
        this.CGp.Refresh(t.BeforeItemData), this.pGp.Refresh(t.AfterItemData), this.GetText(0)
            .SetText(t.ShowText)
    }
}
exports.ItemConvertTipsView = ItemConvertTipsView;
//# sourceMappingURL=ItemConvertTipsView.js.map
