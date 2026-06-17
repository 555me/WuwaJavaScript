"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PayShopNewPlayerView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    PlatformSdkManagerNew_1 = require("../../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    TabViewComponent_1 = require("../../Common/TabComponent/TabViewComponent"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    PayShopDefine_1 = require("../PayShopDefine"),
    DiscountShopView_1 = require("./DiscountShopView"),
    PayShopBigItem_1 = require("./TabItem/PayShopBigItem");
class PayShopNewPlayerView extends DiscountShopView_1.DiscountShopView {
    constructor() {
        super(...arguments), this.r3i = !1, this.I60 = void 0, this.InitItem = () => {
            return new PayShopBigItem_1.PayShopBigItem
        }, this.USe = e => {
            this.TryRefreshTabs(), this.RefreshLoopScroll(this.CurrentSelectTabId)
        }, this.n3i = () => {
            var e;
            this.r3i ? this.RefreshLoopScroll(this.CurrentSelectTabId) : ((e = new ConfirmBoxDefine_1
                        .ConfirmBoxDataNew(138))
                    .FunctionMap.set(1, () => {
                        this.RefreshLoopScroll(this.CurrentSelectTabId)
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)), this
                .r3i = !1
        }
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos.push([7, UE.UIItem])
    }
    AddEventListener() {
        super.AddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPayItemSuccess, this
            .USe)
    }
    RemoveEventListener() {
        super.RemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPayItemSuccess,
            this.USe)
    }
    GetScrollItem() {
        return this.GetItem(6)
    }
    OnStart() {
        super.OnStart(), this.I60 = new TabViewComponent_1.TabViewComponent(this.GetItem(7), 0), this.GetItem(7)
            .SetUIActive(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:NewPlayer 界面Start", [
                "ViewName", this.GetViewName()
            ])
    }
    RefreshLoopScroll(e) {
        var o;
        this.IsDestroyOrDestroying || (e === PayShopDefine_1.NEW_PLAYER_SHOP_WEEK_CARD_TAB_ID ? (this
            .GetLoopScrollViewComponent(1)
            .RootUIComp.SetUIActive(!1), this.GetItem(8)
            .SetUIActive(!1), this.GetItem(7)
            .SetUIActive(!0), o = this.TabGroup.GetSelectedIndex(), this.I60?.ToggleCallBack(o,
                "NewPlayerWeekCardView", this.TabGroup.GetTabItemByIndex(o), void 0), Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShopNewPlayerView Reload(WeekCardView)")) : (
            this.GetItem(7)
            .SetUIActive(!1), this.I60?.SetCurrentTabViewState(!1), super.RefreshLoopScroll(e), Log_1
            .Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShopNewPlayerView Reload")))
    }
    async OnBeforeShowAsyncImplement() {
        var e = await Promise.all([ControllerHolder_1.ControllerHolder.PayGiftController
            .SendPayGiftInfoRequestAsync(), ControllerHolder_1.ControllerHolder.PayItemController
            .SendPayItemInfoRequestAsync()
        ]);
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .GetIfNeedQueryProductInfoForce() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Shop", 10,
                "PayShopNewPlayerView ifNeedQueryProductInfoForce"), await Promise.all([ControllerHolder_1
                .ControllerHolder.PayGiftController.QueryPayGiftInfoAsync(), ControllerHolder_1
                .ControllerHolder.PayItemController.QueryPayItemInfoAsync()
            ])), this.r3i = e.every(e => e), this.n3i()
    }
    OnBeforeShow() {
        this.GetItem(4)
            .SetUIActive(!0), this.TabGroup.SetActive(!0)
    }
    OnBeforeDestroy() {
        this.I60 && (this.I60.DestroyTabViewComponent(), this.I60 = void 0), super.OnBeforeDestroy()
    }
}
exports.PayShopNewPlayerView = PayShopNewPlayerView;
//# sourceMappingURL=PayShopNewPlayerView.js.map
