"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeRewardItem = void 0;
const UE = require("ue"),
    CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
class FlagChallengeRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.n9u = void 0, this.suf = void 0, this.eOf = () => {
            this.suf?.(this.Pe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIScrollViewWithScrollbarComponent],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [7, this.eOf]
        ]
    }
    OnStart() {
        this.n9u = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), () =>
            new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid)
    }
    OnBeforeDestroy() {
        this.suf = void 0
    }
    Refresh(e, i, t) {
        this.Pe = e, this.Pe && (this.GetButton(0)
            .GetRootComponent()
            .SetUIActive(!1), this.GetButton(7)
            .GetRootComponent()
            .SetUIActive(e.CanReceiveReward()), this.GetText(1)
            .SetUIActive(!e.CanReceiveReward() && !e.IsTaskReceived()), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(4), e.GetRewardName()), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(e.IsTaskReceived()), this.GetSprite(2)
            .SetUIActive(e.IsTaskReceived()), this.GetText(8)
            .SetText(e.GetProgressText()), this.n9u.RefreshByData(e.GetRewardList()))
    }
    SetReceiveCallback(e) {
        this.suf = e
    }
}
exports.FlagChallengeRewardItem = FlagChallengeRewardItem;
//# sourceMappingURL=FlagChallengeRewardItem.js.map
