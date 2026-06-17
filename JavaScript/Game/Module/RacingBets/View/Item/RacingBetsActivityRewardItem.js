"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsActivityRewardItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
class RacingBetsActivityRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.$Tt = void 0, this.H3e = void 0, this.Itp = void 0, this.WTc = () => {
            return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
        }, this.qOe = () => {
            this.Itp?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UISprite],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.qOe]
        ]
    }
    OnStart() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), this.WTc)
    }
    async RefreshAsync(t, i, e) {
        this.$Tt = t;
        t = this.$Tt.GetRewardList(), await this.H3e.RefreshByDataAsync(t), this.GetText(0)
            .ShowTextNew(this.$Tt.GetRewardName()), this.GetText(1)
            .SetText(this.$Tt.GetProgressText()), t = this.$Tt.GetTaskStatus();
        this.RefreshState(t), this.GetText(8)
            .ShowTextNew("Dango_CurrencyPage_Status_1"), this.GetText(4)
            .ShowTextNew("Dango_CurrencyPage_Status_2"), this.GetText(9)
            .ShowTextNew("Dango_CurrencyPage_Status_3")
    }
    RefreshState(t) {
        this.GetButton(3)
            .RootUIComp.SetUIActive(t === Protocol_1.Aki.Protocol.$J_.Proto_TaskFinish), this.GetButton(2)
            .RootUIComp.SetUIActive(!1), this.GetText(4)
            .SetUIActive(t === Protocol_1.Aki.Protocol.$J_.Proto_Undone), this.GetSprite(5)
            .SetUIActive(t === Protocol_1.Aki.Protocol.$J_.Proto_Received), this.GetItem(10)
            .SetUIActive(t === Protocol_1.Aki.Protocol.$J_.Proto_TaskFinish)
    }
    BindClickGetButtonCallBack(t) {
        this.Itp = t
    }
}
exports.RacingBetsActivityRewardItem = RacingBetsActivityRewardItem;
//# sourceMappingURL=RacingBetsActivityRewardItem.js.map
