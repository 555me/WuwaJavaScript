"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoRewardItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
class KurotatoRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.X0g = void 0, this.T8e = void 0, this.FVc = () => {
            this.X0g?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UISprite],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.FVc]
        ]
    }
    OnStart() {
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), () =>
            new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid)
    }
    SetReceiveClickCallback(e) {
        this.X0g = e
    }
    Refresh(e, i, t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.GetTitle()), this.GetText(1)
            .SetText(e.Current + "/" + e.Target);
        var r = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.GetDropId()),
            r = (this.T8e?.RefreshByData(r), this.T8e?.LateScrollToLeft(0), 0 === e.Status),
            s = 2 === e.Status,
            e = 1 === e.Status;
        this.GetText(4)
            ?.SetUIActive(r), this.GetButton(5)
            ?.RootUIComp.SetUIActive(e), this.GetSprite(6)
            ?.SetUIActive(e), this.GetItem(7)
            ?.SetUIActive(e), this.GetItem(8)
            ?.SetUIActive(s)
    }
}
exports.KurotatoRewardItem = KurotatoRewardItem;
//# sourceMappingURL=KurotatoRewardItem.js.map
