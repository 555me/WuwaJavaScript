"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CumulativeShopTaskItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    CumulativeShopController_1 = require("./CumulativeShopController");
class CumulativeShopTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.BOe = 0, this.Gy1 = 0, this.bOe = void 0, this.JGe = () => {
            return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
        }, this.Fy1 = () => {
            var i = ConfigManager_1.ConfigManager.CumulativeShopConfig?.GetCumulativeShopTaskConfig(this
                .BOe);
            i && CumulativeShopController_1.CumulativeShopController.ConsumptiveRewardRequest(i.TaskTab)
        }, this.Tu1 = () => {
            this.Gy1 <= 0 || SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Gy1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIButtonComponent],
            [0, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIScrollViewWithScrollbarComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.Fy1],
            [0, this.Tu1]
        ]
    }
    OnStart() {
        this.GetItem(8)
            .SetUIActive(!1), this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(6), this.JGe)
    }
    Refresh(i, t, e) {
        this.BOe = i;
        var i = ConfigManager_1.ConfigManager.CumulativeShopConfig.GetCumulativeShopTaskConfig(this.BOe),
            r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), i.DesString), this.Gy1 = i.SkipId,
                CumulativeShopController_1.CumulativeShopController.GetCumulativeShopData()
                .TaskDataMap.get(this.BOe)),
            s = r.$m1.lMs,
            h = r.$m1.j6n,
            s = (this.GetText(5)
                .SetText(s + "/" + h), CumulativeShopController_1.CumulativeShopController
                .GetCumulativeShopData()
                .CurrencyId),
            h = [{
                IncId: 0,
                ItemId: s
            }, i.RewardScore],
            s = (this.bOe?.RefreshByData([h]), r.DS_.jm1),
            h = r.DS_.mLs,
            r = r.DS_.Hm1;
        0 < s ? (this.GetItem(2)
                .SetUIActive(!1), this.GetItem(3)
                .SetUIActive(!1), this.GetButton(0)
                .RootUIComp.SetUIActive(!1), this.GetButton(1)
                .RootUIComp.SetUIActive(!0), this.GetItem(7)
                .SetUIActive(!0)) : (0 < r && r <= h ? (this.GetItem(2)
                    .SetUIActive(!1), this.GetItem(3)
                    .SetUIActive(!0), this.GetButton(0)
                    .RootUIComp.SetUIActive(!1)) : (s = 0 < i.SkipId, this.GetItem(2)
                    .SetUIActive(!s), this.GetItem(3)
                    .SetUIActive(!1), this.GetButton(0)
                    .RootUIComp.SetUIActive(s)), this.GetButton(1)
                .RootUIComp.SetUIActive(!1), this.GetItem(7)
                .SetUIActive(!1)), 1 < i.MaxFinishCount ? (this.GetItem(10)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), "LeiXiao_TaskNum", h, r)
                ) : this.GetItem(10)
            .SetUIActive(!1)
    }
}
exports.CumulativeShopTaskItem = CumulativeShopTaskItem;
//# sourceMappingURL=CumulativeShopTaskItem.js.map
