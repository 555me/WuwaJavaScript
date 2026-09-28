"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PayGiftController = void 0;
const Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
PlatformSdkManagerNew_1 = require("../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
KuroSdkReport_1 = require("../../KuroSdk/KuroSdkReport");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../Ui/UiManager");
FeatureRestrictionTemplate_1 = require("../Common/FeatureRestrictionTemplate");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
LogReportDefine_1 = require("../LogReport/LogReportDefine");
PayItemController_1 = require("../PayItem/PayItemController");
SdkViewData_1 = require("../SdkUI/SdkViewData");
PayShopDefine_1 = require("./PayShopDefine");
class PayGiftController extends UiControllerBase_1.UiControllerBase
{
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(23642, PayGiftController.hFi)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(23642)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SdkPayEnd; this.MSe)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SdkPayEnd; this.MSe)
    }
    static OnShopInfoNotify(e)
    {
        ModelManager_1.ModelManager.PayGiftModel.Version = e.DBs.K7n, ModelManager_1.ModelManager.PayGiftModel.InitDataByServer(e.DBs.RBs)
    }
    static OnShopInfoReceive(e)
    {
        e && (ModelManager_1.ModelManager.PayGiftModel.Version = e.K7n, ModelManager_1.ModelManager.PayGiftModel.InitDataByServer(e.RBs))
    }
    static async QueryPayGiftInfoAsync()
    {
        var e = ModelManager_1.ModelManager.PayGiftModel.GetDataList();
        r = new Array;
        for (const o of e) r.push(o.ProductId);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Pay", 28, "QueryProductInfoAsync", ["resultArray", e.length]), await PayItemController_1.PayItemController.QueryProductInfoAsync(r)
    }
    static async SendPayGiftInfoRequestAsync()
    {
        var e = Protocol_1.Aki.Protocol.Yhs.create();
        e = (e.K7n = ModelManager_1.ModelManager.PayGiftModel.Version, await Net_1.Net.CallAsync(26799, e));
        return !(!e || (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25815), !e.K7n) || !e.OUs || (ModelManager_1.ModelManager.PayGiftModel.Version = e.K7n, ModelManager_1.ModelManager.PayGiftModel.InitDataByServer(e.OUs), 0))
    }
    static SendPayGiftInfoRequest(t = !1)
    {
        var e = Protocol_1.Aki.Protocol.Yhs.create();
        e.K7n = ModelManager_1.ModelManager.PayGiftModel.Version, Net_1.Net.Call(26799, e; e =>
        {
            if (e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25815), e.K7n) && e.OUs)
            {
                ModelManager_1.ModelManager.PayGiftModel.Version = e.K7n, ModelManager_1.ModelManager.PayGiftModel.InitDataByServer(e.OUs, t);
                var e = ModelManager_1.ModelManager.PayGiftModel.GetDataList();
                r = new Array;
                for (const o of e) r.push(o.ProductId);
                ControllerHolder_1.ControllerHolder.PayItemController.QueryProductInfoAsync(r)
            }
        })
    }
    static mFa(a)
    {
        var e = Protocol_1.Aki.Protocol.zhs.create();
        e.s5n = a;
        e.K7n = ModelManager_1.ModelManager.PayGiftModel.Version, Net_1.Net.Call(21930, e; e =>
        {
            var r, o, t;
            n = ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsById(a);
            e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (r = ConfigManager_1.ConfigManager.ItemConfig.GetItemName(n.GetGoodsData().ItemId); o = ConfigManager_1.ConfigManager.ItemConfig.GetItemDesc(n.GetGoodsData().ItemId), (t = new LogReportDefine_1.SdkPayGetServerBillEvent).s_sdk_pay_order = e.CBs, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t), ControllerHolder_1.ControllerHolder.KuroSdkController.SdkPay(n.GetGetPayGiftData().PayId, e.CBs, r, o, e.gBs)) : e.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrPayShopDataChanged ? this.SendPayGiftInfoRequest() : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20285)
        })
    }
    static SdkPay(e)
    {
        var r, o;
        if (PayItemController_1.PayItemController.CurrentBlockBetaState && ConfigManager_1.ConfigManager.CommonConfig?.GetBetaBlockRecharge()) return r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(165), void ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r);
        FeatureRestrictionTemplate_1.FeatureRestrictionTemplate.TemplateForPioneerClient.Check() && e === PayShopDefine_1.MONTH_CARD_SHOP_ID ? (r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(165), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)) : (PayItemController_1.PayItemController.CurrentBlockIosPayState && 1 === Info_1.Info.PlatformType && (r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(134), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)), ModelManager_1.ModelManager.PayGiftModel.GetPayGiftDataById(e)?.NeedConsoleRulePrompt && Info_1.Info.IsHomeConsolePlatform() ? ModelManager_1.ModelManager.PayShopModel.ConsoleExtraPerformancePayGiftId = e : ModelManager_1.ModelManager.PayShopModel.ConsoleExtraPerformancePayGiftId = 0, PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? (r = ModelManager_1.ModelManager.PayGiftModel.GetPayShopGoodsById(e)?.GetGetPayGiftData()?.ProductId) ? PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()?.NeedShowSdkProductInfoBeforePay() ? (o = ModelManager_1.ModelManager.PayItemModel.GetProductInfoByGoodsId(r); o = SdkViewData_1.SdkPayProductInformationViewData.Create(o.Name, o.Desc, r, function (e)
        {
            PayItemController_1.PayItemController.SdkPayNew(e)
        }), UiManager_1.UiManager.OpenView("SdkPayProductInformationView", o)) : PayItemController_1.PayItemController.SdkPayNew(r) : Log_1.Log.CheckError() && Log_1.Log.Error("Pay", 16, "PayGiftController SdkPay failed, productId is null") : this.mFa(e))
    }
}(exports.PayGiftController = PayGiftController).MSe = e =>
{
    0 === e && (ModelManager_1.ModelManager.PayShopModel.ConsoleExtraPerformancePayGiftId = 0)
};
PayGiftController.hFi = e =>
{
    ControllerHolder_1.ControllerHolder.KuroSdkController.CancelCurrentWaitPayItemTimer();
    var r = {
        PayItemId: e.s5n,
        OrderId: e.CBs,
        ItemId: e.L8n,
        ItemCount: e.n9n
    };
    ModelManager_1.ModelManager.PayGiftModel.GetPayGiftDataById(e.fBs.s5n).Phrase(e.fBs), KuroSdkReport_1.KuroSdkReport.OnPayShopDirectBuy(e.s5n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPayItemSuccess, r)
};
//# sourceMappingURL=PayGiftController.js.map
