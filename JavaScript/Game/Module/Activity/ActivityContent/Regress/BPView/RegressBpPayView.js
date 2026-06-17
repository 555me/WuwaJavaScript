"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegressBpPayView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    ActivityRegressDefine_1 = require("../ActivityRegressDefine");
class RegressBpPayView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.TDe = void 0, this.H3e = void 0, this.USe = () => {
            this.CloseMe()
        }, this.xli = () => {
            this.CloseMe()
        }, this.z7f = () => {
            var e = ActivityRegressDefine_1.RECALL_PAY_BP_GIFT_ID;
            ControllerHolder_1.ControllerHolder.PayGiftController.SdkPay(e)
        }, this.rOe = () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.J7f = () => {
            var e, i, t, r = this.GetText(7),
                s = this.GetText(8);
            r && s && ((e = ModelManager_1.ModelManager.PayGiftModel?.GetPayGiftDataById(
                ActivityRegressDefine_1.RECALL_PAY_BP_GIFT_ID)) ? (t = (e = e.GetPayShopGoods())
                .IsDirect(), i = e.GetPriceData(), t ? r.SetText(e.GetDirectPriceText()) : r
                .SetText(i.NowPrice.toString()), (t = i.OriginalPrice) ? (s.SetUIActive(!0), s
                    .SetText(`<s>${t.toString()}</s>`)) : s.SetUIActive(!1)) : (r.SetText(""), s
                .SetUIActive(!1)))
        }, this.kOe = e => {
            this.mGe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIGridLayout],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.xli],
            [9, this.z7f]
        ]
    }
    async OnBeforeStartAsync() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetGridLayout(5), this.rOe)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPayItemSuccess, this.USe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPayItemSuccess, this.USe)
    }
    OnBeforeShow() {
        this.tGo(), this.mGe(), this.Z3e(), this.J7f(), this.GetItem(10)
            .SetUIActive(!1)
    }
    OnBeforeHide() {
        this.jm()
    }
    OnBeforeDestroy() {
        this.jm(), this.H3e = void 0
    }
    Z3e() {
        var e = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData?.Id;
        e && (e = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressDisposableReward(e)) && (e =
            ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e.HighRewardPreviewId),
            this.H3e?.RefreshByData(e))
    }
    tGo() {
        this.jm(), this.TDe = TimerSystem_1.RealTimeTimerSystem.Forever(this.kOe, TimeUtil_1.TimeUtil
            .InverseMillisecond)
    }
    mGe() {
        var e = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData,
            [e, i] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(e);
        this.GetText(2)
            .SetUIActive(e), e && this.GetText(2)
            .SetText(i)
    }
    jm() {
        TimerSystem_1.RealTimeTimerSystem.Has(this.TDe) && (TimerSystem_1.RealTimeTimerSystem.Remove(this.TDe),
            this.TDe = void 0)
    }
}
exports.RegressBpPayView = RegressBpPayView;
//# sourceMappingURL=RegressBpPayView.js.map
