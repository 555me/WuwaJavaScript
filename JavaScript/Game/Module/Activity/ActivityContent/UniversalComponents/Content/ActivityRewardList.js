"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRewardList = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
class ActivityRewardList extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.s4e = void 0, this.a4e = void 0, this.ShowReceivedCallBack = void 0, this
            .InitCommonGridItem = () => {
                var t = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return t.ShowReceivedCallBack = this.ShowReceivedCallBack, t
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem]
        ]
    }
    InitGridLayout(t) {
        this.a4e = t, void 0 === this.s4e && (this.s4e = new GenericLayout_1.GenericLayout(this
            .GetHorizontalLayout(2), this.a4e))
    }
    SetCommonTitle() {
        this.GetText(1)
            .ShowTextNew("CollectActivity_reward")
    }
    SetTitleByTextId(t) {
        this.GetText(1)
            .ShowTextNew(t)
    }
    SetTitleByText(t) {
        this.GetText(1)
            .SetText(t)
    }
    GetBgTexture() {
        return this.GetTexture(0)
    }
    RefreshItemLayout(t, e) {
        this.s4e.RefreshByData(t, e)
    }
    GetLayoutItemList() {
        return this.s4e.GetLayoutItemList()
    }
    SetItemLayoutVisible(t) {
        this.s4e.SetActive(t)
    }
}
exports.ActivityRewardList = ActivityRewardList;
//# sourceMappingURL=ActivityRewardList.js.map
