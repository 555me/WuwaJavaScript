"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PayShopRootView = void 0;
const UE = require("ue"),
    LanguageSystem_1 = require("../../../Core/Common/LanguageSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    BaseConfigController_1 = require("../../../Launcher/BaseConfig/BaseConfigController"),
    PlatformSdkManagerNew_1 = require("../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RedDotController_1 = require("../../RedDot/RedDotController"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    UiDefine_1 = require("../../Ui/Define/UiDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    TotalTopUpPageActivityEnterPanel_1 = require(
        "../Activity/ActivityContent/TotalTopUp/View/TotalTopUpPageActivityEnterPanel"),
    ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder"),
    CommonTabComponentData_1 = require("../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../Common/TabComponent/TabComponentWithCaptionItem"),
    PayShopTabItem_1 = require("../Common/TabComponent/TabItem/PayShopTabItem"),
    TabViewComponent_1 = require("../Common/TabComponent/TabViewComponent"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    PayShopGoods_1 = require("./PayShopData/PayShopGoods"),
    PayShopViewData_1 = require("./PayShopData/PayShopViewData"),
    PayShopDefine_1 = require("./PayShopDefine"),
    PayShopAccumulateItem_1 = require("./PayShopTab/TabItem/PayShopAccumulateItem");
class PayShopRootView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.PayShopId = 1, this.TabComponent = void 0, this.TabViewComponent = void 0,
            this.TabShopList = [], this.CountDownTextActive = !1, this.CountDownText = void 0, this
            .UpdateInterval = 0, this.GoodsList = [], this.AllowTick = !1, this.kFi = !1, this.PayShopViewData =
            void 0, this.uah = void 0, this.Ox1 = void 0, this.yBg = void 0, this.FFi = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:Root 打开客服反馈"), ControllerHolder_1
                    .ControllerHolder.KuroSdkController.OpenCustomerService(3)
            }, this.mVa = () => {
                let e = "";
                var t = LanguageSystem_1.LanguageSystem.PackageLanguage;
                t === CommonDefine_1.KOREAN_ISO639_1 ? e = ConfigManager_1.ConfigManager.CommonConfig
                    .GetKoShopRuleUrl() : t === CommonDefine_1.JAPANESE_ISO639_1 && (e = ConfigManager_1
                        .ConfigManager.CommonConfig.GetJaShopRuleUrl()), "" !== e ? (Log_1.Log.CheckDebug() &&
                        Log_1.Log.Debug("Shop", 10, "PayShop:Root 打开商城规则", ["url", e]), ControllerHolder_1
                        .ControllerHolder.KuroSdkController.OpenExternalUrl(e)) : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("Shop", 10, "PayShop:Root 打开商城规则失败，没有配置链接", ["url", e])
            }, this.W7t = () => {
                this.CloseMe()
            }, this.fqe = (e, t) => {
                return new PayShopTabItem_1.PayShopTabItem
            }, this.pqe = e => {
                var e = this.TabShopList[e],
                    t = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoDynamicTabId(e),
                    t = ConfigManager_1.ConfigManager.DynamicTabConfig.GetTabViewConfById(t)
                    .ChildViewName;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:Root 点击切换界面", ["ViewName", t]),
                    this.VFi(e), this.uah = e, ControllerHolder_1.ControllerHolder.PayShopController
                    .SendRequestPayShopUpdate(e, !0)
            }, this.yqe = e => {
                e = this.TabShopList[e], e = ModelManager_1.ModelManager.PayShopModel.GetTabInfoByPayShopIdId(
                e);
                return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e
                    .TabName))
            }, this.y9p = e => {
                this.S9p(e)
            }, this.kov = () => {
                if (this.TabComponent) {
                    var t = this.Gov();
                    if (!this.qov(this.TabShopList, t)) {
                        var i = this.PayShopId;
                        let e = 0;
                        void 0 !== i && 0 <= (i = t.indexOf(i)) && (e = i), this.TabShopList = t, Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:Root TabShopList可见性变更", [
                                "TabShopList", t
                            ], ["SelectIndex", e]), this.jFi(this.TabShopList, e)
                    }
                }
            }, this.HFi = e => {
                this.jFi(this.TabShopList, 0)
            }, this.SwitchPayShopTabItem = (e, t) => {
                var i = this.TabShopList.indexOf(e);
                this.PayShopViewData || (this.PayShopViewData = new PayShopViewData_1.PayShopViewData, this
                        .PayShopViewData.PayShopId = e), this.PayShopViewData.SwitchId = t, this.TabComponent
                    .SelectToggleByIndex(i, !0)
            }, this.KFi = (e, t, i) => {
                t === this.PayShopId && this.TabViewComponent.GetCurrentTabView()
                    .RefreshView?.(i)
            }, this.QFi = e => {
                var t, i;
                this.uah === e && (PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                    ?.HidePlayStationStoreIcon(), t = ModelManager_1.ModelManager.PayShopModel
                    .GetPayShopInfoDynamicTabId(e), t = ConfigManager_1.ConfigManager.DynamicTabConfig
                    .GetTabViewConfById(t)
                    .ChildViewName, Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:Root 切换界面",
                        ["ViewName", t], ["Switch", this.PayShopViewData?.SwitchId]), this.TabComponent
                    ?.SetTitleIconVisible(!0), this.PayShopId = e, this.RefreshCurrency(e), i = this
                    .TabShopList.indexOf(e), i = this.TabComponent.GetTabItemByIndex(i), 1 === e ? this
                    .TabViewComponent.ToggleCallBack(e, t, i, this.PayShopViewData?.RecommendId) : this
                    .TabViewComponent.ToggleCallBack(e, t, i, this.PayShopViewData?.SwitchId), this
                    .UpdateGoodsList(), this.UpdateInterval = 0, this.PayShopViewData && (this
                        .PayShopViewData.SwitchId = void 0, this.PayShopViewData.RecommendId = void 0),
                    100 === e) && (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.PayShopRechargeRedDot, !0), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.RefreshPayShopInstanceRedDot, e))
            }, this.XFi = (e, t) => {
                t && ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(131))
                    .FunctionMap.set(1, () => {
                        this.$Fi(), this.coh()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t), Log_1
                    .Log.CheckInfo()) && Log_1.Log.Info("Shop", 10, "PayShop:Root 商品数据不同步,打开弹窗")
            }, this.YFi = e => {
                var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(131);
                t.FunctionMap.set(1, () => {
                    this.TabViewComponent.GetCurrentTabView()
                        .RefreshView?.(e), this.UpdateGoodsList(), this.coh()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
            }, this.ekn = () => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(131);
                e.FunctionMap.set(1, () => {
                        this.CloseMe(), this.coh()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:Root 商品VersionCode不同步,打开弹窗")
            }, this.qx1 = (e, ...t) => {
                this.Ox1?.SetUiActive(!0), this.Ox1?.RefreshTextById(e, ...t)
            }, this.JFi = e => {
                e = e.get(this.PayShopId);
                e && this.TabViewComponent.GetCurrentTabView()
                    .RefreshView?.(e)
            }
    }
    OnBeforeCreate() {
        this.PayShopViewData = this.OpenParam
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.FFi],
            [9, this.mVa]
        ]
    }
    async OnBeforeStartAsync() {
        var e = await Promise.all([ControllerHolder_1.ControllerHolder.PayShopController.SendRequestPayShopInfo(
                    !0, UiDefine_1.UI_REQUEST_TIMEOUT), ActivityControllerHolder_1.ActivityControllerHolder
                .TotalTopUpController?.RequestScoreInfoAsync(UiDefine_1.UI_REQUEST_TIMEOUT)
            ]),
            t = (this.Ox1 = new PayShopAccumulateItem_1.PayShopAccumulateItem, []),
            i = this.Ox1.CreateByActorAsync(this.GetItem(10)
                .GetOwner());
        t.push(i), ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController
            ?.CheckCurrentTotalUpRunning() && (this.yBg = new TotalTopUpPageActivityEnterPanel_1
                .TotalTopUpPageActivityEnterPanel, i = this.yBg.CreateByResourceIdAsync(
                    "UiItem_CumulativeRechargeActivityEnter", this.GetItem(1)), t.push(i)), await Promise.all(
            t), this.yBg?.SetUiActive(!1), e.every(e => e) || this.CloseMe()
    }
    OnBeforeShow() {
        this.yBg?.PlayStartSequence()
    }
    OnStart() {
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.fqe, this.pqe, this.yqe);
        this.TabComponent = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(0), e,
                this.W7t), this.TabViewComponent = new TabViewComponent_1.TabViewComponent(this.GetItem(1)),
            this.zFi(), this.PayShopId = void 0, this.GetButton(6)
            .RootUIComp.SetRaycastTarget(!0), this.CountDownText = this.GetText(3), this.CountDownTextActive =
            this.GetItem(2)
            .bIsUIActive, this.TabComponent.SetTitle(""), this.TabComponent.SetTitleIconVisible(!1), this.ZFi(),
            this.dVa(), this.SBg()
    }
    ZFi() {
        RedDotController_1.RedDotController.BindRedDot("CustomerService", this.GetItem(7))
    }
    e3i() {
        RedDotController_1.RedDotController.UnBindGivenUi("CustomerService", this.GetItem(7))
    }
    dVa() {
        var e = LanguageSystem_1.LanguageSystem.PackageLanguage,
            e = e === CommonDefine_1.KOREAN_ISO639_1 || e === CommonDefine_1.JAPANESE_ISO639_1;
        this.GetButton(9)
            .RootUIComp.SetUIActive(e)
    }
    SBg() {
        var e = 0 === (this.PayShopViewData?.ShowShopIdList?.length ?? 0),
            t = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController
            ?.CheckCurrentTotalUpRunning() ?? !1;
        this.yBg?.SetUiActive(e && t)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshAllPayShop, this.HFi), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SwitchPayShopTabItem, this.SwitchPayShopTabItem),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshGoods, this.KFi), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SwitchPayShopView, this.QFi), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.RefreshPayShop, this.XFi), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.RefreshGoodsList, this.YFi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .UnLockGoods, this.JFi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .ShopVersionCodeChange, this.ekn), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .RefreshShopAccumulateCurrency, this.qx1), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.TryRefreshRootShopMoney, this.y9p), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnPayItemSuccess, this.kov), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .GoodsSoldOut, this.kov)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshAllPayShop, this.HFi), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SwitchPayShopTabItem, this.SwitchPayShopTabItem),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods, this.KFi), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SwitchPayShopView, this.QFi), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.RefreshPayShop, this.XFi), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.RefreshGoodsList, this.YFi), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.UnLockGoods, this.JFi), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.ShopVersionCodeChange, this.ekn), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.RefreshShopAccumulateCurrency, this.qx1), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.TryRefreshRootShopMoney, this.y9p), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnPayItemSuccess, this.kov), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.GoodsSoldOut, this.kov)
    }
    OnAfterShow() {
        this.PayShopId ? this.TabViewComponent.SetCurrentTabViewState(!0) : (this.SelectDefaultPayShop(), this
            .RefreshCountDownText())
    }
    VFi(e) {
        var t = this.GetItem(5);
        e && ControllerHolder_1.ControllerHolder.KuroSdkController.NeedShowCustomerService() ? t.SetUIActive(
            100 === e) : t.SetUIActive(!1)
    }
    zFi() {
        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(4), "FriendMyUid", ModelManager_1.ModelManager
            .FunctionModel.PlayerId.toString())
    }
    OnAfterHide() {
        this.TabViewComponent.SetCurrentTabViewState(!1), PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            ?.HidePlayStationStoreIcon()
    }
    OnBeforeDestroy() {
        this.e3i(), this.TabComponent && (this.TabComponent.Destroy(), this.TabComponent = void 0), this
            .TabViewComponent && (this.TabViewComponent.DestroyTabViewComponent(), this.TabViewComponent =
                void 0), this.TabShopList = []
    }
    async RefreshCurrency(e) {
        e = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoMoney(e);
        await this.S9p(e)
    }
    async S9p(e) {
        await this.TabComponent.SetCurrencyItemList(e), this.Ox1?.RefreshCurrencyTex(e[0]), this.TabComponent
            .GetCurrencyItemList()
            .forEach(e => {
                100 === this.PayShopId ? e.SetButtonActive(!1) : e.RefreshAddButtonActive(), e
                    .SetToPayShopFunction()
            })
    }
    SelectDefaultPayShop() {
        var e;
        this.TabShopList = this.Gov(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:Root 页签数据",
            ["TabShopList", this.TabShopList]), this.PayShopViewData?.PayShopId ? (e = this.TabShopList
            .indexOf(this.PayShopViewData.PayShopId), this.jFi(this.TabShopList, e)) : this.jFi(this
            .TabShopList, 0)
    }
    Gov() {
        const i = BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTip();
        let o;
        return this.PayShopViewData && 0 !== this.PayShopViewData?.ShowShopIdList?.length ? o = this
            .PayShopViewData.ShowShopIdList.slice() : (o = [], ModelManager_1.ModelManager.PayShopModel
                .GetPayShopIdList()
                .forEach(e => {
                    var t = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoTabViewType(e);
                    i ? PayShopDefine_1.iosLimitModePayShopViewType.includes(t) && o.push(e) :
                        PayShopDefine_1.payShopViewTabType.includes(t) && o.push(e)
                })), o.filter(e => ModelManager_1.ModelManager.PayShopModel.IsPayShopVisible(e))
    }
    qov(t, i) {
        if (t.length !== i.length) return !1;
        for (let e = 0; e < t.length; e++)
            if (t[e] !== i[e]) return !1;
        return !0
    }
    jFi(e, s = 0) {
        const h = e.length;
        this.TabComponent.RefreshTabItemByLength(h, () => {
            for (let e = 0; e < h; e++) {
                var t = this.TabComponent.GetTabItemByIndex(e),
                    i = this.TabShopList[e],
                    o = t.GetNameTextComponent(),
                    n = ModelManager_1.ModelManager.PayShopModel.GetTabInfoByPayShopIdId(i);
                t.RefreshContentItem(i), t.BindRedDot("PayShopInstance", i), LguiUtil_1.LguiUtil
                    .SetLocalTextNew(o, n.TabName)
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:Root 选择页签", ["Index", s]), this
                .TabComponent?.SelectToggleByIndex(s)
        })
    }
    $Fi() {
        this.TabViewComponent.GetCurrentTabView()
            .RefreshView?.(), this.UpdateGoodsList();
        var e = ModelManager_1.ModelManager.PayShopModel.GetPayShopCountDownData(this.PayShopId);
        e && e.RemainingTime > TimeUtil_1.TimeUtil.TimeDeviation && (this.UpdateInterval = e.RemainingTime *
            CommonDefine_1.MILLIONSECOND_PER_SECOND), this.kFi = !1
    }
    coh() {
        UiManager_1.UiManager.CloseView("GiftPackageDetailsView"), UiManager_1.UiManager.CloseView(
            "ExchangePopView")
    }
    UpdateTime(e) {
        void 0 !== this.UpdateInterval && (0 < this.UpdateInterval ? this.UpdateInterval -= e : (this
            .RefreshCountDownText(), (e = ModelManager_1.ModelManager.PayShopModel
                .GetPayShopCountDownData(this.PayShopId)) && (this.UpdateInterval = e.RemainingTime *
                CommonDefine_1.MILLIONSECOND_PER_SECOND)))
    }
    RefreshCountDownText() {
        var e = ModelManager_1.ModelManager.PayShopModel.GetPayShopCountDownData(this.PayShopId);
        void 0 === e ? (this.CountDownTextActive = !1, this.GetItem(2)
            .SetUIActive(!1), this.UpdateInterval = void 0) : void 0 === e.CountDownText ? (this
            .CountDownTextActive = !1, this.GetItem(2)
            .SetUIActive(!1), void 0 !== this.UpdateInterval && this.UpdateInterval <= 0 && !this.kFi && (
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Shop", 27, "发送协议请求商店"), ControllerHolder_1
                .ControllerHolder.PayShopController.SendRequestPayShopUpdate(this.PayShopId, !1), this
                .kFi = !0), this.UpdateInterval = void 0) : (this.CountDownTextActive || (this.GetItem(2)
                .SetUIActive(!0), this.CountDownTextActive = !0), e = ModelManager_1.ModelManager
            .PayShopModel.GetPayShopUpdateTime(this.PayShopId), e = PayShopGoods_1.PayShopGoods
            .GetEndTimeShowText(e), LguiUtil_1.LguiUtil.SetLocalText(this.CountDownText, "RefreshTime", e))
    }
    UpdateGoodsList() {
        this.GoodsList = ModelManager_1.ModelManager.PayShopModel.GetNeedCheckGoods(this.PayShopId), this
            .AllowTick = !0
    }
    TickGoodList() {
        if (this.AllowTick)
            if (!this.GoodsList || this.GoodsList.length <= 0) this.AllowTick = !1;
            else {
                var e = [],
                    t = [];
                for (const i of this.GoodsList) i.NeedUpdate() && (i.IsDirect() ? e : t)
                    .push(i.GetGoodsId());
                t.length <= 0 && e.length <= 0 || (this.AllowTick = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "Shop", 27, "请求刷新商品", ["goodsList", t]), 0 < t.length && ControllerHolder_1
                    .ControllerHolder.PayShopController.SendRequestPayShopItemUpdate(t), 0 < e.length &&
                    ControllerHolder_1.ControllerHolder.PayGiftController.SendPayGiftInfoRequest(!0))
            }
    }
    OnTick(e) {
        super.OnTick(e), this.TickGoodList(), this.UpdateTime(e), this.yBg?.OnTick()
    }
}
exports.PayShopRootView = PayShopRootView;
//# sourceMappingURL=PayShopRootView.js.map
