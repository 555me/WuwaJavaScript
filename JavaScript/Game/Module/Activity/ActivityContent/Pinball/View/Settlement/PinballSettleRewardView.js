"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballSettleRewardView = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    CommonItemSmallItemGrid_1 = require("../../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew");
class PinballSettleRewardView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.T8e = void 0, this.rOe = () => new CommonItemSmallItemGrid_1
            .CommonItemSmallItemGrid
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIScrollViewWithScrollbarComponent]
        ]
    }
    ShowRewardGot() {
        this.GetText(0)
            ?.SetUIActive(!0), this.GetScrollViewWithScrollbar(1)
            ?.RootUIComp.SetUIActive(!1)
    }
    ShowRewardList(e) {
        this.GetText(0)
            ?.SetUIActive(!1), this.GetScrollViewWithScrollbar(1)
            ?.RootUIComp.SetUIActive(!0), this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(1), this.rOe), this.T8e.RefreshByData(e)
    }
}
exports.PinballSettleRewardView = PinballSettleRewardView;
//# sourceMappingURL=PinballSettleRewardView.js.map
