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
        super(...arguments), this.BOe = 0, this.NTt = () => {}, this.bOe = void 0, this.ConfirmQuick = void 0,
            this.qEp = !1, this.W2e = () => {
                var t = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return t.ShowReceivedCallBack = () => this.qEp, t
            }, this.FVc = () => {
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
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), () =>
            this.W2e()), this.ConfirmQuick = new ButtonItem_1.ButtonItem(this.GetButton(6)
            .RootUIComp), this.ConfirmQuick.SetFunction(this.FVc)
    }
    SetClickCallback(t) {
        this.NTt = t
    }
    Refresh(t, e, i) {
        this.BOe = t, this.qEp = !1;
        var r, s, o = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetWeekTaskById(t);
        o && (this.GetText(0)
            ?.ShowTextNew(o.Title), r = ActivityControllerHolder_1.ActivityControllerHolder
            .WuWuLogisticsActivityController.ActivityId, (r = ModelManager_1.ModelManager.ActivityModel
                .GetActivityById(r)
                ?.GetTaskById(t)) ? (this.qEp = r.IsRewarded, this.mnp(o.DropId), t = r.Progress, s = r
                .TargetProgress, t = this.gnp(o.ProgressType, t, s), this.GetText(1)
                ?.SetUIActive(!0), this.GetText(1)
                ?.SetText(t), this.fnp(r.State)) : (this.GetText(1)
                ?.SetUIActive(!1), this.fnp(0), this.mnp(o.DropId)))
    }
    fnp(t) {
        var e = 0 === t,
            i = 1 === t,
            t = 2 === t;
        this.GetItem(4)
            ?.SetUIActive(e), this.GetItem(5)
            ?.SetUIActive(i || t), this.GetItem(7)
            ?.SetUIActive(t), this.GetButton(6)
            ?.RootUIComp.SetUIActive(i), this.ConfirmQuick?.SetRedDotVisible(i)
    }
    gnp(t, e, i) {
        switch (t) {
            case 1:
                return "" + e;
            case 2:
                return e + "/" + i;
            default:
                return
        }
    }
    mnp(t) {
        !t || t <= 0 || (t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t), this
            .bOe?.RefreshByData(t))
    }
}
exports.WuWuLogisticsMissionItem = WuWuLogisticsMissionItem;
//# sourceMappingURL=WuWuLogisticsMissionItem.js.map
