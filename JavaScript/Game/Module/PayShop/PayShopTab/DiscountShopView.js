"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DiscountShopView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    PlatformSdkManagerNew_1 = require("../../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    TabComponent_1 = require("../../Common/TabComponent/TabComponent"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    PayShopGoods_1 = require("../PayShopData/PayShopGoods"),
    PayShopItem_1 = require("./TabItem/PayShopItem"),
    PayShopSwitchItem_1 = require("./TabItem/PayShopSwitchItem"),
    TIMEGAP = 1e3;
class DiscountShopView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.TabGroup = void 0, this.PayShopGoodsList = [], this.CurrentSelectTabId = 0,
            this.LoopScrollView = void 0, this.CurrentShopId = 0, this.CurTabNum = 0, this.TDe = void 0, this
            .Uhh = !1, this.z30 = !1, this.t3i = (e, t, i) => {
                this.CurrentShopId === t && this.CurrentSelectTabId === i && (this.TryRefreshTabs(), this
                    .LoopScrollView.RefreshAllGridProxies())
            }, this.i3i = e => {
                this.RefreshLoopScroll(this.CurrentSelectTabId)
            }, this.InitItem = () => {
                return new PayShopItem_1.PayShopItem
            }, this.fqe = (e, t) => {
                return new PayShopSwitchItem_1.PayShopSwitchItem
            }, this.pqe = e => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:TabView 点击刷新商品", ["ViewName", this
                    .GetViewName()
                ]);
                var t = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(this.CurrentShopId),
                    t = (this.CurrentSelectTabId = t[e], this.RefreshLoopScroll(this.CurrentSelectTabId), this
                        .B5t(), new LogReportDefine_1.OnClickPayShopTabLogEvent);
                t.i_shop_id = this.CurrentShopId, t.i_tab_id = this.CurrentSelectTabId, ControllerHolder_1
                    .ControllerHolder.LogReportController.LogReport(t), this.y9p()
            }, this.y9p = () => {
                var e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabDataByPayShopIdAndTabId(this
                    .CurrentShopId, this.CurrentSelectTabId);
                e && 0 < (e = e.MoneyList)
                    .length && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TryRefreshRootShopMoney,
                        e)
            }, this.CheckIfNeedShowPlayStationStoreIcon = () => {
                if (this.Uhh) {
                    let e = !1;
                    for (const t of this.PayShopGoodsList)
                        if (e = !(t instanceof PayShopGoods_1.PayShopGoods) || t.IsDirect()) break;
                    e ? PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                        ?.ShowPlayStationStoreIcon(0) : PlatformSdkManagerNew_1.PlatformSdkManagerNew
                        .GetPlatformSdk()
                        ?.HidePlayStationStoreIcon()
                }
            }, this.GetProxyData = e => this.PayShopGoodsList[e]
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [2, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIText]
        ]
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GoodsSoldOut, this.i3i), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RefreshGoods, this.t3i), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.SdkPayEnd, this.CheckIfNeedShowPlayStationStoreIcon)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GoodsSoldOut, this.i3i), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods, this.t3i), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.SdkPayEnd, this.CheckIfNeedShowPlayStationStoreIcon)
    }
    OnStart() {
        this.TabGroup = new TabComponent_1.TabComponent(this.GetHorizontalLayout(2)
            .GetRootComponent(), this.fqe, this.pqe, this.GetItem(3));
        var e = this.GetScrollItem();
        this.LoopScrollView = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), e
                .GetOwner(), this.InitItem), this.GetItem(0)
            .SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(8)
            .SetUIActive(!1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:TabView 界面Start", [
                "ViewName", this.GetViewName()
            ])
    }
    GetScrollItem() {
        return this.GetItem(0)
    }
    J30() {
        if (this.z30) {
            let e = !1;
            var t = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(this.CurrentShopId);
            (e = t.length !== this.CurTabNum ? !0 : e) && (this.z30 = !1, EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.RefreshPayShop, this.CurrentShopId, !0))
        }
    }
    B5t() {
        var t = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabDataByPayShopIdAndTabId(this
            .CurrentShopId, this.CurrentSelectTabId);
        if (4 === this.CurrentShopId && t && 0 < t.BeginTime && 0 < t.EndTime) {
            let e = t.EndTime - TimeUtil_1.TimeUtil.GetServerTime();
            e <= 0 && (e = 0);
            t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat9(e);
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "ExchangeEntryLeftTimeText", t.CountDownText)
        } else LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "ExchangeEntryTipsText");
        this.GetText(10)
            .SetUIActive(4 === this.CurrentShopId)
    }
    RefreshLoopScroll(e) {
        this.PayShopGoodsList = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this.CurrentShopId,
                e), this.LoopScrollView.ReloadProxyData(this.GetProxyData, this.PayShopGoodsList.length, !1),
            this.GetLoopScrollViewComponent(1)
            .RootUIComp.SetUIActive(0 < this.PayShopGoodsList.length), this.GetItem(8)
            .SetUIActive(this.PayShopGoodsList.length <= 0), this.CheckIfNeedShowPlayStationStoreIcon()
    }
    OnAfterShow() {
        this.CurrentShopId = this.Params;
        let e = 0;
        if (this.ExtraParams) {
            const i = this.ExtraParams;
            var t = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(this.CurrentShopId);
            e = t.findIndex(e => e === i), e = MathUtils_1.MathUtils.Clamp(e, 0, t.length - 1)
        }
        this.GetText(5)
            .SetUIActive(!1), this.UpdateTabs(e), this.kot(), this.OnDiscountShopAfterShow(), this.Shh(), Log_1
            .Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:TabView 界面AfterShow", ["ViewName", this
                .GetViewName()
            ])
    }
    OnDiscountShopAfterShow() {}
    kot() {
        this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.o3i()
        }, TIMEGAP)
    }
    xHe() {
        void 0 !== this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    o3i() {
        var e, t, i = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(this.CurrentShopId);
        for ([e, t] of this.TabGroup.GetTabItemMap()) t.RefreshCountDown(this.CurrentShopId, i[e]);
        this.B5t(), this.J30(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .DiscountShopTimerRefresh)
    }
    TryRefreshTabs() {
        var e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(this.CurrentShopId);
        this.CurTabNum !== e.length && (e = e.findIndex(e => e === this.CurrentSelectTabId), this.UpdateTabs(-
            1 === e ? 0 : e))
    }
    UpdateTabs(i) {
        const s = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(this.CurrentShopId);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:TabView 页签数据", ["ViewName", this
            .GetViewName()
        ], ["Data", s]);
        var e = s.length;
        this.CurTabNum = e, this.TabGroup.ResetLastSelectTab();
        this.TabGroup.RefreshTabItemByLength(e, () => {
            var e, t;
            for ([e, t] of this.TabGroup.GetTabItemMap()) t.UpdateView(this.CurrentShopId, s[e]), t
                .BindRedDot("PayShopTab", s[e]);
            this.TabGroup.SelectToggleByIndex(i, !0)
        }), Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:TabView 选择页签", ["ViewName", this
            .GetViewName()
        ]), this.z30 = !0
    }
    RefreshView(e) {
        "number" != typeof e && (this.TryRefreshTabs(), this.RefreshLoopScroll(this.CurrentSelectTabId))
    }
    OnShowUiTabViewFromToggle() {
        this.Uhh = !0, this.AfterShowUiTabViewFromToggle()
    }
    AfterShowUiTabViewFromToggle() {}
    AfterHideTabViewBase(e) {}
    OnHideUiTabViewBase(e) {
        this.xHe(), this.Uhh = !1, this.AfterHideTabViewBase(e)
    }
    OnBeforeDestroy() {
        this.TabGroup.Destroy(), this.LoopScrollView.ClearGridProxies()
    }
    async Shh() {
        var e = PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .GetIfNeedQueryProductInfoForce();
        if (!e) {
            var t = new Array;
            for (const i of this.PayShopGoodsList) i instanceof PayShopGoods_1.PayShopGoods ? i.IsDirect() &&
                "" !== i.GetGoodsData()
                .GetProductId() && t.push(i.GetGoodsData()
                    .GetProductId()) : t.push(i.ProductId);
            await ControllerHolder_1.ControllerHolder.PayItemController.QueryProductInfoAsync(t), this
                .LoopScrollView.RefreshAllGridProxies()
        }
    }
}
exports.DiscountShopView = DiscountShopView;
//# sourceMappingURL=DiscountShopView.js.map
