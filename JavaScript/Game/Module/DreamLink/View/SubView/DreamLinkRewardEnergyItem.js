"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DreamLinkRewardEnergyItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ActivitySmallItemGrid_1 = require("../../../Activity/ActivityContent/UniversalComponents/ActivitySmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
class DreamLinkRewardEnergyItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.RewardScrollView = void 0, this.q8u = void 0, this.W2e =
        () => {
            return new ActivitySmallItemGrid_1.ActivitySmallItemGrid
        }, this.qOe = () => {
            this.q8u?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIButtonComponent],
            [0, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIScrollViewWithScrollbarComponent],
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.qOe]
        ]
    }
    OnStart() {
        this.RewardScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(
                6), this.W2e), this.GetButton(0)
            .RootUIComp.SetUIActive(!1), this.GetItem(4)
            .SetUIActive(!1)
    }
    Refresh(e, i, t) {
        this.Data = e;
        var r, s, a = ConfigManager_1.ConfigManager.DreamLinkConfig.GetEnergyRewardConfig(e.Id);
        a && (r = 1 === e.Status, s = 2 === e.Status, e = 0 === e.Status, this.jqe(a.DropId, s), this.GetText(3)
            .SetText(a.NeedEnergy.toString()), this.GetText(7)
            .SetUIActive(r), this.GetItem(2)
            .SetUIActive(s), this.GetButton(1)
            .RootUIComp.SetUIActive(e))
    }
    SetBtnClickCallback(e) {
        this.q8u = e
    }
    jqe(e, i) {
        var t = [];
        for (const s of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e)) {
            var r = {
                Item: s,
                HasClaimed: i
            };
            t.push(r)
        }
        this.RewardScrollView.RefreshByData(t)
    }
}
exports.DreamLinkRewardEnergyItem = DreamLinkRewardEnergyItem;
//# sourceMappingURL=DreamLinkRewardEnergyItem.js.map
