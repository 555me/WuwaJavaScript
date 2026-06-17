"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseRewardItem = void 0;
const UE = require("ue"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
class TrapDefenseRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.n9u = void 0, this.OnClaimRewardCallback = void 0, this
            .s9u = () => {
                this.OnClaimRewardCallback?.(this.Pe)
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
            [7, this.s9u]
        ]
    }
    OnStart() {
        this.n9u = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), () =>
            new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid)
    }
    Refresh(e, i, t) {
        this.Pe = e, this.Pe && (this.GetButton(0)
            .GetRootComponent()
            .SetUIActive(!1), this.GetButton(7)
            .GetRootComponent()
            .SetUIActive(3 === e.State), this.GetText(1)
            .SetUIActive(3 !== e.State && 1 !== e.State), 0 === e.State && this.GetText(1)
            .SetText(e.GetUnlockRemainTimeStr()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e
                .Desc), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(1 === e.State), this.GetSprite(2)
            .SetUIActive(1 === e.State), this.GetText(8)
            .SetText(e.CurProgress + "/" + e.Target), this.n9u.RefreshByData(e.ItemList))
    }
}
exports.TrapDefenseRewardItem = TrapDefenseRewardItem;
//# sourceMappingURL=TrapDefenseRewardItem.js.map
