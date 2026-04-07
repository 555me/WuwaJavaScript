"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWuLogisticsMissionItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
class WuWuLogisticsMissionItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.BOe = 0, this.NTt = () => {}, this.bOe = void 0, this.ConfirmQuick = void 0, this.FVc = () => {
            this.NTt?.(this.BOe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIExtendToggle],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid), this.ConfirmQuick = new ButtonItem_1.ButtonItem(this.GetButton(6).RootUIComp), this.ConfirmQuick.SetFunction(this.FVc)
    }
    SetClickCallback(e) {
        this.NTt = e
    }
    Refresh(e, t, i) {
        this.BOe = e;
        var r, s, o = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetWeekTaskById(e);
        o && (this.JzC(o.DropId), this.GetText(0)?.ShowTextNew(o.Title), r = ActivityControllerHolder_1.ActivityControllerHolder.WuWuLogisticsActivityController.ActivityId, r = ModelManager_1.ModelManager.ActivityModel.GetActivityById(r)?.GetTaskById(e)) && (e = r.Progress, s = r.TargetProgress, o = this.ZzC(o.ProgressType, e, s), this.GetText(1)?.SetText(o), this.eJC(r.State))
    }
    eJC(e) {
        var t = 0 === e,
            i = 1 === e,
            e = 2 === e;
        this.GetItem(4)?.SetUIActive(t), this.GetItem(5)?.SetUIActive(i || e), this.GetItem(7)?.SetUIActive(e), this.GetButton(6)?.RootUIComp.SetUIActive(i), this.ConfirmQuick?.SetRedDotVisible(i)
    }
    ZzC(e, t, i) {
        switch (e) {
            case 1:
                return "" + t;
            case 2:
                return t + "/" + i;
            default:
                return
        }
    }
    JzC(e) {
        !e || e <= 0 || (e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e), this.bOe?.RefreshByData(e))
    }
}
exports.WuWuLogisticsMissionItem = WuWuLogisticsMissionItem;
//# sourceMappingURL=WuWuLogisticsMissionItem.js.map