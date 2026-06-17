"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PayShopController = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    GiftType_1 = require("../../../Core/Define/Config/SubType/GiftType"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    PlatformSdkManagerNew_1 = require("../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    KuroSdkReport_1 = require("../../KuroSdk/KuroSdkReport"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    FeatureRestrictionTemplate_1 = require("../Common/FeatureRestrictionTemplate"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    PayItemController_1 = require("../PayItem/PayItemController"),
    PayShopViewData_1 = require("./PayShopData/PayShopViewData"),
    PayShopDefine_1 = require("./PayShopDefine"),
    ExchangePopData_1 = require("./PopView/Exchange/ExchangePopData");
class PayShopController extends UiControllerBase_1.UiControllerBase {
        static OnRegisterNetEvent() {
            Net_1.Net.Register(25838, PayShopController.dFi), Net_1.Net.Register(23510, PayShopController.CFi),
                Net_1.Net.Register(20734, PayShopController.gFi), Net_1.Net.Register(25411, PayShopController.fFi)
        }
        static OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(25838), Net_1.Net.UnRegister(23510), Net_1.Net.UnRegister(20734), Net_1.Net
                .UnRegister(25411)
        }
        static OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe)
        }
        static async SendRequestPayShopInfo(e = !0, o = 0) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 27, "PayShop:ShopItem 请求商品信息");
            var t = Protocol_1.Aki.Protocol.ils.create(),
                t = (t.K7n = ModelManager_1.ModelManager.PayShopModel.Version, await Net_1.Net.CallAsync(15559, t,
                    o));
            if (t) {
                if (t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return ModelManager_1.ModelManager.PayShopModel
                    .Version !== t.K7n && ModelManager_1.ModelManager.PayShopModel.ClearData(), o = t.OUs,
                    ModelManager_1.ModelManager.PayShopModel.Version = t.K7n, ModelManager_1.ModelManager
                    .PayShopModel.SetPayShopInfoList(o), ModelManager_1.ModelManager.PayShopModel
                    .SetPayShopTabData(t.Okd), ModelManager_1.ModelManager.PayShopModel.SetPayShopRecommendData(
                        t.qkd), Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 27, "PayShop:ShopItem 请求商品信息结束",
                        ["version", t.K7n], ["info", o]), ControllerHolder_1.ControllerHolder.PayGiftController
                    .OnShopInfoReceive(t?.DBs), !0;
                e && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 29049)
            }
            return !1
        }
        static async SendRequestPayShopUpdateAsync(e, o) {
            const t = new CustomPromise_1.CustomPromise;
            return this.SendRequestPayShopUpdate(e, o, e => {
                t.SetResult(e)
            }), t.Promise
        }
        static SendRequestPayShopUpdate(a, n, i) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:Root 请求刷新商城数据", ["ShopId", a], ["IsSwitch",
                n
            ]);
            var e = Protocol_1.Aki.Protocol.ols.create();
            e.s5n = a, Net_1.Net.Call(25460, e, e => {
                if (e)
                    if (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) {
                        const t = e.YVn;
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:Root 请求刷新商城数据成功", [
                            "ShopId", a
                        ], ["IsSwitch", n]), ModelManager_1.ModelManager.PayShopModel.SetPayShopInfo(t);
                        var o = PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                            .GetIfNeedQueryProductInfoForce();
                        const r = () => {
                            n ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .SwitchPayShopView, t.s5n) : EventSystem_1.EventSystem.Emit(
                                EventDefine_1.EEventName.RefreshPayShop, t.s5n, !0), i?.(e)
                        };
                        o && 0 < (o = this.pFi(a))
                            ?.length ? ControllerHolder_1.ControllerHolder.PayItemController
                            .QueryProductInfoAsync(o)
                            .then(() => {
                                r()
                            }) : r()
                    } else ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e
                        .Q4n, 17668), i?.(e);
                else i?.(void 0)
            })
        }
        static pFi(e) {
            var o = new Array;
            if (100 === e)
                for (const t of ModelManager_1.ModelManager.PayItemModel.GetDataList()) o.push(t.ProductId);
            if (PayShopDefine_1.payGiftRoutedShopSet.has(e))
                for (const r of ModelManager_1.ModelManager.PayGiftModel.GetPayGiftDataList()) o.push(r.ProductId);
            return o
        }
        static SendRequestPayShopItemUpdate(e) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 27, "PayShop:ShopItem 请求刷新商品列表", ["goodsIdList", e]);
            var o = Protocol_1.Aki.Protocol.sls.create();
            o.Q7n = e, Net_1.Net.Call(21806, o, e => {
                var o;
                e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (o = e.bMs, ModelManager_1.ModelManager
                        .PayShopModel.SetPayShopGoodsList(o)) : ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28088)
            })
        }
        static SendRequestPayShopBuy(e, o = 1) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:ShopItem 请求购买商品", ["Id", e], ["Count", o]);
            var t = ModelManager_1.ModelManager.PayShopModel.GetPayShopGoods(e)
                .GetGoodsData();
            PayShopController.SendRequestPayShopNormalBuy(e, o, t)
        }
        static SendRequestPayShopNormalBuy(o, t, r) {
            var e = Protocol_1.Aki.Protocol.hls.create();
            e.s5n = o, e.m9n = t, e.K7n = ModelManager_1.ModelManager.PayShopModel.Version, Net_1.Net.Call(21567, e,
                e => {
                    e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop",
                                10, "PayShop:ShopItem 购买商品成功", ["Id", o], ["Count", t]), ModelManager_1
                            .ModelManager.PayShopModel.UpdatePayShopGoodsCount(e.s5n, e.m9n), EventSystem_1
                            .EventSystem.Emit(EventDefine_1.EEventName.PayShopGoodsBuy)) : e.Q4n === Protocol_1
                        .Aki.Protocol.Q4n.Proto_ErrPayShopDataChanged ? (Log_1.Log.CheckInfo() && Log_1.Log
                            .Info("Shop", 10, "PayShop:ShopItem 商品数据不同步,通知versioncode变化", ["Id", o], ["Count",
                                t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshPayShop, r
                                .ShopId, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .ShopVersionCodeChange)) : ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26207)
                })
        }
        static ActivityPayShopBuyRequest(e, o) {
            var t;
            0 !== e.length && (t = e[0].s5n, t = ModelManager_1.ModelManager.PayShopModel.GetPayShopGoods(t)
                .GetGoodsData(), PayShopController.BTg(e, t, o))
        }
        static BTg(i, _, l) {
            var e = new Protocol_1.Aki.Protocol.SIg;
            e.EIg = i, e.K7n = ModelManager_1.ModelManager.PayShopModel.Version, Net_1.Net.Call(15236, e, e => {
                if (e) {
                    var o = e.EIg,
                        t = o.length !== i.length;
                    t ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 43, "[PayShop] 部分活动商品购买失败") : Log_1
                        .Log.CheckInfo() && Log_1.Log.Info("Shop", 43, "[PayShop] 活动商品购买成功");
                    for (const a of i) ModelManager_1.ModelManager.PayShopModel
                        .UpdateActivityPayShopGoodsCount(a.s5n, a.m9n);
                    if (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityPayShopGoodsBuy, _
                            .ShopId, i, ModelManager_1.ModelManager.PayShopModel.Version), t) {
                        var r = [];
                        for (const n of i) o.some(e => e.s5n === n.s5n) || r.push(n);
                        l?.(!0, r)
                    } else l?.(!0);
                    e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21177)
                } else l?.(!1)
            })
        }
        static OpenGiftDetailsView(e) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:ShopItem 打开礼包界面");
            var o = new ExchangePopData_1.ExchangePopData;
            o.PayShopGoods = e, UiManager_1.UiManager.OpenView("GiftPackageDetailsView", o), !PayShopDefine_1
                .payGiftRoutedShopSet.has(e.PayShopId) && 6 !== e.PayShopId || ((o = new LogReportDefine_1
                        .OnOpenGiftPackageDetailsViewLogEvent)
                    .i_id = e.GetGoodsData()
                    .Id, o.i_shop_id = e.PayShopId, o.i_tab_id = e.GetGoodsData()
                    .TabId, o.i_buy_through_third_party = e.IfPayGift() ? 1 : 0, ControllerHolder_1.ControllerHolder
                    .LogReportController.LogReport(o))
        }
        static OpenExchangePopView(e, o) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:ShopItem 打开兑换界面");
            var t = new ExchangePopData_1.ExchangePopData,
                r = ModelManager_1.ModelManager.PayShopModel.GetPayShopGoods(e);
            t.PayShopGoods = r, t.ShopItemResource = "UiItem_ShopItem", t.GetMaxBuyCount = o?.GetMaxBuyCount ??
                void 0, t.CheckIfCanBuy = o?.CheckIfCanBuy ?? void 0, UiManager_1.UiManager.OpenView(
                    "ExchangePopView", t), 4 !== r?.PayShopId && 5 !== r?.PayShopId || ((o = new LogReportDefine_1
                        .OnClickPayShopItemLogEvent)
                    .i_id = e, o.i_shop_id = r.PayShopId, o.i_tab_id = r.GetGoodsData()
                    .TabId, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o))
        }
        static OpenBuySkinDetailView(e) {
            var o, t;
            e.IsDirect() ? (o = e.GetGoodsData()
                    .Id, ControllerHolder_1.ControllerHolder.PayGiftController.SdkPay(o), (t = new LogReportDefine_1
                        .OnOpenGiftPackageDetailsViewLogEvent)
                    .i_id = o, t.i_shop_id = e.PayShopId, t.i_tab_id = e.GetGoodsData()
                    .TabId, t.i_buy_through_third_party = e.IfPayGift() ? 1 : 0, ControllerHolder_1.ControllerHolder
                    .LogReportController.LogReport(t)) : ControllerHolder_1.ControllerHolder.PayShopController
                .OpenBuyViewByGoodsId(e)
        }
        static OpenBuyViewByGoodsId(e, o) {
            var t = e.GetGoodsData()
                .Id;
            if (e.SaveRemindState(TimeUtil_1.TimeUtil.GetServerTime()), e.CheckIfMonthCardItem()) this
                .OpenGiftDetailsView(e);
            else {
                if (11 === e.GetGoodsData()
                    .GetRewardItemType()) {
                    var r = e.GetGoodsData()
                        .GetGiftId();
                    if (r && (ConfigManager_1.ConfigManager.GiftPackageConfig?.GetGiftPackageConfig(r))
                        ?.Type === GiftType_1.GiftType.Fixed) return void this.OpenGiftDetailsView(e)
                }
                this.OpenExchangePopView(t, o)
            }
        }
        static OpenPayShopView(e = void 0, o = void 0) {
            ModelManager_1.ModelManager.FunctionModel.IsOpen(10010) ? UiManager_1.UiManager.OpenView(
                    "PayShopRootView", e, o) : ControllerHolder_1.ControllerHolder.GenericPromptController
                .ShowPromptByCode("FunctionDisable")
        }
        static OpenPayShopViewWithTab(e, o) {
            var t;
            ModelManager_1.ModelManager.FunctionModel.IsOpen(10010) ? UiManager_1.UiManager.IsViewOpen(
                    "PayShopRootView") ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .SwitchPayShopTabItem, e, o) : ((t = new PayShopViewData_1.PayShopViewData)
                    .PayShopId = e, t.SwitchId = o, this.OpenPayShopView(t)) : ControllerHolder_1.ControllerHolder
                .GenericPromptController.ShowPromptByCode("FunctionDisable")
        }
        static OpenPayShopViewToRecharge() {
            var e;
            if (PayItemController_1.PayItemController.CurrentBlockBetaState && FeatureRestrictionTemplate_1
                .FeatureRestrictionTemplate.TemplateForPioneerClient.Check()) return e = new ConfirmBoxDefine_1
                .ConfirmBoxDataNew(165), void ControllerHolder_1.ControllerHolder.ConfirmBoxController
                .ShowConfirmBoxNew(e);
            UiManager_1.UiManager.IsViewShow("PayShopRootView") ? EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.SwitchPayShopTabItem, 100, 1) : ((e = new PayShopViewData_1.PayShopViewData)
                .PayShopId = 100, PayShopController.OpenPayShopView(e))
        }
        static ClosePayShopGoodDetailPopView() {
            for (const e of ["ExchangePopView", "GiftPackageDetailsView"]) UiManager_1.UiManager.IsViewOpen(e) &&
                UiManager_1.UiManager.CloseView(e)
        }
    }(exports.PayShopController = PayShopController)
    .dFi = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 27, "PayShop:ShopItem NotifyPayShopInfo 接收到商品信息更新", ["version",
            e.K7n
        ]);
        var o = e.OUs;
        ModelManager_1.ModelManager.PayShopModel.Version = e.K7n, ModelManager_1.ModelManager.PayShopModel
            .SetPayShopInfoList(o), ModelManager_1.ModelManager.PayShopModel.SetPayShopTabData(e.Okd), ModelManager_1
            .ModelManager.PayShopModel.SetPayShopRecommendData(e.qkd), ControllerHolder_1.ControllerHolder
            .PayGiftController.OnShopInfoNotify(e)
    }, PayShopController.CFi = e => {
        e = e.ABs;
        ModelManager_1.ModelManager.PayShopModel.UnLockPayShopGoods(e)
    }, PayShopController.fFi = e => {
        e = e.bMs;
        ModelManager_1.ModelManager.PayShopModel.SetPayShopGoodsList(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop",
            27, "PayShop:ShopItem NotifyPayShopConditionFinish 接收到商品信息更新"), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.OnPayShopConditionFinish, e)
    }, PayShopController.gFi = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 27, "PayShop:ShopItem NotifyPayShopDirectBuy 接收到直购结构", ["id", e
                .PBs
            ], ["count", e.n9n]), KuroSdkReport_1.KuroSdkReport.OnPayShopDirectBuy(e.PBs), void 0 !== e.PBs && 0 !== e
            .PBs && ModelManager_1.ModelManager.PayShopModel.UpdatePayShopGoodsCount(e.PBs, e.n9n), e.PBs !==
            PayShopDefine_1.MONTH_CARD_SHOP_ID && e.PBs !== PayShopDefine_1.BATTLE_PASS_PRIMARY_ID && e.PBs !==
            PayShopDefine_1.BATTLE_PASS_HIGH_ID && (e.PBs, PayShopDefine_1.BATTLE_PASS_PRIMARY_TO_HIGH_ID),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PayShopGoodsBuy)
    }, PayShopController.nye = () => {
        ModelManager_1.ModelManager.FunctionModel.IsOpen(10010) && PayShopController.SendRequestPayShopInfo(!1)
    }, PayShopController.RQe = (e, o) => {
        10010 === e && o && PayShopController.SendRequestPayShopInfo(!1)
    };
//# sourceMappingURL=PayShopController.js.map
