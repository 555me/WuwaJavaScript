"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerLimitRewardItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    CommonItemSmallItemGrid_1 = require("../../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
class WheelTowerLimitRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.H3e = void 0, this.huf = void 0, this.FVc = () => {
            this.huf?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.FVc]
        ]
    }
    OnStart() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), () =>
            new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, void 0)
    }
    Refresh(e, t, r) {
        var i = ConfigManager_1.ConfigManager.WheelTowerConfig.GetRewardConfigById(e),
            i = (this.GetText(0)
                ?.ShowTextNew(i.Desc), ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(
                    i.DropId)),
            i = (this.H3e?.RefreshByData(i), ModelManager_1.ModelManager.WheelTowerModel.ActivityData),
            o = i.IsRewardCanReceive(e),
            a = i.IsRewardCompleted(e),
            o = (this.GetButton(4)
                ?.RootUIComp.SetUIActive(o), this.GetItem(6)
                ?.SetUIActive(a), this.GetItem(5)
                ?.SetUIActive(!o && !a), i.GetTask(e));
        this.GetText(1)
            ?.SetText(o.Current + "/" + o.Target)
    }
    SetOnClickReceiveCallback(e) {
        this.huf = e
    }
}
exports.WheelTowerLimitRewardItem = WheelTowerLimitRewardItem;
//# sourceMappingURL=WheelTowerLimitRewardItem.js.map
