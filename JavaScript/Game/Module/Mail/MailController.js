"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MailController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
ErrorCodeById_1 = require("../../../Core/Define/ConfigQuery/ErrorCodeById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventCSharpBridge_1 = require("../../Common/Event/EventCSharpBridge");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../Ui/UiManager");
FunctionController_1 = require("../Functional/FunctionController");
LogReportDefine_1 = require("../LogReport/LogReportDefine");
PayShopViewData_1 = require("../PayShop/PayShopData/PayShopViewData");
ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController");
SkipTaskManager_1 = require("../SkipInterface/SkipTaskManager");
class MailController extends UiControllerBase_1.UiControllerBase
{
    static ShowMailFloatTipsByTextKey(e)
    {
        e = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(e, "");
        StringUtils_1.StringUtils.IsEmpty(e) || ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(e)
    }
    static OnAddOpenViewCheckFunction()
    {
        UiManager_1.UiManager.AddOpenViewCheckFunction("MailBoxView", MailController.CanOpenView, "MailController.CanOpenView")
    }
    static OnRemoveOpenViewCheckFunction()
    {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("EditFormationView", MailController.CanOpenView)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading; this.dyi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsRequestSelectMail; this.Obm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsRequestPickMailAttachment; this.Gbm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsRequestDeleteMail; this.Fbm)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading; this.dyi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsRequestSelectMail; this.Obm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsRequestPickMailAttachment; this.Gbm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsRequestDeleteMail; this.Fbm)
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(23473; this.Cyi), Net_1.Net.Register(26857; this.gyi), Net_1.Net.Register(29563; this.fyi)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(23473), Net_1.Net.UnRegister(26857), Net_1.Net.UnRegister(29563)
    }
    static SelectedMail(e)
    {
        e && (e.GetWasScanned() ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SelectedMail, e.Id, e.ConfigId), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SwitchUnfinishedFlag)) : this.RequestReadMail(e.Id, e.ConfigId))
    }
    static RequestReadMail(e, o)
    {
        var r = new Protocol_1.Aki.Protocol.Nss;
        r.s5n = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Mail", 28, "邮件控制器：RequestReadMail 未阅读邮件，申请阅读", ["mailId", e]), Net_1.Net.Call(28556, Protocol_1.Aki.Protocol.Nss.create(r); e =>
        {
            var r;
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23264) : (r = ModelManager_1.ModelManager.MailModel.GetMailInstanceById(e.s5n)) && (r.ReadTime = MathUtils_1.MathUtils.LongToNumber(e.ebs); r.ExpiryTime = MathUtils_1.MathUtils.LongToNumber(e.jb_), r.IsIntervalMail && (r.IntervalExpiryTime = r.ExpiryTime), ModelManager_1.ModelManager.MailModel.SetMailStatusByStatusCode(e.Y4n, r), Log_1.Log.CheckInfo() && Log_1.Log.Info("Mail", 28, "邮件控制器：阅读选中，状态码", ["response.State", e.Y4n]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SelectedMail, e.s5n, o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SwitchUnfinishedFlag)); r = Protocol_1.Aki.Protocol.Fss.encode(e).finish().slice().buffer, EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsOnReadMailResponse, r))
        })
    }
    static RequestPickAttachment(e, o)
    {
        var r = new Protocol_1.Aki.Protocol.Vss;
        t = CommonParamById_1.configCommonParamById.GetIntConfig("mail_take_limit");
        r.I7n = e.slice(0, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Mail", 28, "邮件控制器：RequestPickAttachment 申请领取附件", ["attachmentIds", r.I7n]), Net_1.Net.Call(26154, Protocol_1.Aki.Protocol.Vss.create(r); r =>
        {
            if (r)
            {
                if (r.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs)
                {
                    let e = "";
                    switch (ErrorCodeById_1.configErrorCodeById.GetConfig(r.Q4n).Id)
                    {
                        case 10008:
                        case 400012:
                            e = "MailOverLimit";
                            break;
                        case 1e4:
                            e = "MailOutOfDate"
                    }
                    "" !== e ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(e) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(r.Q4n, 17764)
                }
                else ModelManager_1.ModelManager.MailModel.SetLastPickedAttachments(r.lbs, o);
                r = Protocol_1.Aki.Protocol.$ss.encode(r).finish().slice().buffer;
                EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsOnPickMailAttachmentResponse, r, o)
            }
        })
    }
    static RequestMailFavorite(e, o, t, a)
    {
        var r;
        ModelManager_1.ModelManager.MailModel.CanRequestMailFavorite(e, o) ? ((r = new Protocol_1.Aki.Protocol.J7v).s5n = e; r.t9v = o, Net_1.Net.Call(25757, Protocol_1.Aki.Protocol.J7v.create(r); e =>
        {
            var r;
            (e ? (r = MathUtils_1.MathUtils.LongToNumber(e.jb_), e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17539), t) : (ModelManager_1.ModelManager.MailModel.ApplyMailFavoriteResponse(e.s5n, o, e.Y4n, r), a)) : t)?.()
        })) : t?.()
    }
    static RequestDeleteFavoriteMail(e)
    {
        var r = ModelManager_1.ModelManager.MailModel.GetMailInstanceById(e);
        r && (r.IsFavorite ? this.RequestMailFavorite(e, !1, void 0, () =>
        {
            this.RequestDeleteMail([e])
        }) : this.RequestDeleteMail([e]))
    }
    static RequestDeleteMail(e)
    {
        var r = new Protocol_1.Aki.Protocol.Hss;
        r.I7n = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Mail", 28, "邮件控制器：RequestDeleteMail请求删除邮件", ["mailId", e]), Net_1.Net.Call(20158, Protocol_1.Aki.Protocol.Hss.create(r); e =>
        {
            if (e)
            {
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19962);
                else if (0 < e._bs.length)
                {
                    for (const r of e._bs) ModelManager_1.ModelManager.MailModel.DeleteMail(r);
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Mail", 28, "邮件控制器：删除邮件", ["邮件id", e._bs]), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("MailDelete"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DeletingMail, e._bs)
                }
                e = Protocol_1.Aki.Protocol.jss.encode(e).finish().slice().buffer;
                EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsOnDeleteMailResponse, e)
            }
        })
    }
    static OpenMailJumpView(e)
    {
        var r = e.GetSubContentJumpId();
        o = e.GetSubContentJumpParam();
        e = e.GetSubContentJumpParam2();
        t = ConfigManager_1.ConfigManager.MailConfig.GetMailToConfigById(r);
        if (t) return this.ysy(t.JumpId, o, e) ? void 0 : void SkipTaskManager_1.SkipTaskManager.RunByConfigId(t.JumpId);
        this.zty(r, o, e) || FunctionController_1.FunctionController.OpenFunctionRelateView(r)
    }
    static ysy(e, r, o)
    {
        e = ConfigManager_1.ConfigManager.SkipInterfaceConfig.GetAccessPathConfig(e);
        if (!e) return !1;
        if (38 !== e.SkipName) return !1;
        if ("InventoryView" !== e.Val1) return !1;
        var t, a;
        i = ModelManager_1.ModelManager.FunctionModel;
        for ([t, a] of e.FunctionOpenCheckMap)
            if (!i.IsOpen(t)) return ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(a), !0;
        e = Number(e.Val2);
        r = 0 < r ? r : isNaN(e) ? 0 : e;
        e = 0 < o ? o : 0;
        return r <= 0 && e <= 0 ? (UiManager_1.UiManager.OpenView("InventoryView"), !0) : this.tiy(r, e)
    }
    static zty(e, r, o)
    {
        if (r <= 0 && o <= 0) return !1;
        switch (e)
        {
            case 10009:
                return 0 < r ? (ControllerHolder_1.ControllerHolder.GachaController.OpenGachaView(r), !0) : !1;
            case 10053:
                return 0 < r ? (ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(r), !0) : !1;
            case 10010:
                return 0 < r ? (this.Jty(r, o), !0) : !1;
            case 10022:
                return 0 < r ? (UiManager_1.UiManager.OpenView("TutorialView",
                {
                    TutorialId: r
                }), !0) : !1;
            case 10051:
                return 0 < r ? (UiManager_1.UiManager.OpenView("HandBookEntranceView",
                {
                    SelectedTabType: r
                }), !0) : !1;
            case 10002:
                return this.tiy(r, o);
            case 10023:
            case 10003:
            case 10001:
                return this.Hiy(e, r, o);
            default:
                return !1
        }
    }
    static Hiy(e, r, o)
    {
        if (r <= 0) return !1;
        let t = void 0;
        switch (e)
        {
            case 10023:
                t = "AdventureGuideView";
                break;
            case 10003:
                t = "CalabashRootView";
                break;
            case 10001:
                t = "RoleRootView";
                break;
            default:
                return !1
        }
        e = 10023 === e ? ModelManager_1.ModelManager.AdventureGuideModel.GetAdventureGuideTabList() : ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList(t);
        e = e.find(e => e.Id === r) ?? e.find(e => e.TabIndex === r) ?? (r < e.length ? e[r] : void 0);
        if (!e) return !1;
        var a = e.ChildViewName;
        i = 0 < o ? o : void 0;
        switch (t)
        {
            case "AdventureGuideView":
                return ControllerHolder_1.ControllerHolder.AdventureGuideController.OpenGuideView(a, i), !0;
            case "CalabashRootView":
                return ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashRootView(a, i), !0;
            case "RoleRootView":
                return ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainView(0, 0, [], a), !0;
            default:
                return !1
        }
    }
    static Jty(e, r)
    {
        var o;
        ModelManager_1.ModelManager.FunctionModel.IsOpen(10010) ? 1 === e && 0 < r ? ((o = new PayShopViewData_1.PayShopViewData).PayShopId = 1; o.RecommendId = r, UiManager_1.UiManager.IsViewOpen("PayShopRootView") && UiManager_1.UiManager.CloseView("PayShopRootView"), ControllerHolder_1.ControllerHolder.PayShopController.OpenPayShopView(o)) : ControllerHolder_1.ControllerHolder.PayShopController.OpenPayShopViewWithTab(e, r) : ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("FunctionDisable")
    }
    static tiy(r, e)
    {
        var o;
        return !(r <= 0 && e <= 0 || (0 < r && 0 <= (o = ModelManager_1.ModelManager.InventoryModel.GetOpenIdMainTypeConfig().findIndex(e => e.Id === r)) && ModelManager_1.ModelManager.InventoryModel.SetSelectedTypeIndex(o), 0 < e ? UiManager_1.UiManager.OpenView("InventoryView", e) : UiManager_1.UiManager.OpenView("InventoryView"), 0))
    }
    static RecordMailJumpLog(e)
    {
        var r = new LogReportDefine_1.MailJumpLogEvent;
        r.s_mail_id = e.Id;
        r.i_level = e.GetMailLevel();
        r.l_received_time = e.GetReceiveTime();
        r.i_reason = e.GetAddReason();
        r.l_take_time = TimeUtil_1.TimeUtil.GetServerTimeStamp(), ControllerHolder_1.ControllerHolder.LogReportController.LogReport(r)
    }
}
exports.MailController = MailController, (_a = MailController).CanOpenView = e => ModelManager_1.ModelManager.FunctionModel.IsOpen(10020);
MailController.Cyi = e =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Mail", 28, "邮件控制器：OnMailInfosNotify [Mail]6100 Mails response, length: ", ["response.MailInfos.length", e.sbs.length]);
    for (const o of e.sbs)
    {
        ModelManager_1.ModelManager.MailModel.GetMailListLength() >= ModelManager_1.ModelManager.MailModel.GetMailCapacity() && Log_1.Log.CheckError() && Log_1.Log.Error("Mail", 28, "[MailError]MailBox is fulfilled");
        var r = new Protocol_1.Aki.Protocol.L5s(o);
        ModelManager_1.ModelManager.MailModel.AddMail(r, !1)
    }
    ModelManager_1.ModelManager.MailModel.ReloadMailList(), ModelManager_1.ModelManager.MailModel.RefreshLocalNewMailMap(), _a.dyi()
};
MailController.gyi = e =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Mail", 28, "[MailMessage]6100:MailDeleteNotify");
    var r = e.s5n;
    ModelManager_1.ModelManager.MailModel.DeleteMail(r), Log_1.Log.CheckInfo() && Log_1.Log.Info("Mail", 28, "邮件控制器：OnMailDeleteNotify A mail was deleted, id: ", ["deletingMailId", r]), UiManager_1.UiManager.IsViewShow("MailContentView") && UiManager_1.UiManager.CloseView("MailContentView");
    e.x9n === Protocol_1.Aki.Protocol.I5s.Proto_PublicCancelled ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("MailRecall") : ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("MailDelete"), ModelManager_1.ModelManager.MailModel.RefreshLocalNewMailMap(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DeletingMailPassively)
};
MailController.fyi = e =>
{
    var r;
    void 0 !== e.hbs && void 0 !== e.hbs && (ModelManager_1.ModelManager.MailModel.GetMailListLength() >= ModelManager_1.ModelManager.MailModel.GetMailCapacity() && Log_1.Log.CheckError() && Log_1.Log.Error("Mail", 28, "邮件控制器：MailBox is fulfilled!"); r = new Protocol_1.Aki.Protocol.L5s(e.hbs), void 0 !== ModelManager_1.ModelManager.MailModel.GetMailInstanceById(r.s5n) ? Log_1.Log.CheckError() && Log_1.Log.Error("Mail", 28, "邮件控制器：This mail exist! id: ", ["newMailInfo.Id", r.s5n]) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Mail", 28, "邮件控制器：OnMailAddNotify New mail added, id: ", ["newMailInfo.Id", r.s5n]), ModelManager_1.ModelManager.MailModel.AddMail(r), ModelManager_1.ModelManager.MailModel.GetMailInstanceById(r.s5n)?.SetAddReason(e.x9n), ModelManager_1.ModelManager.MailModel.RefreshLocalNewMailMap(); e.x9n === Protocol_1.Aki.Protocol.R5s.Proto_BagFull ? _a.dyi("BagOverLimit") : _a.dyi("NewMail"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AddingNewMail)))
};
MailController.dyi = (e = "NewMail") =>
{
    var r;
    ModelManager_1.ModelManager.GameModeModel.WorldDoneAndLoadingClosed && ((r = Time_1.Time.NowSeconds - ModelManager_1.ModelManager.MailModel.LastTimeShowNewMailTipsTime > ConfigManager_1.ConfigManager.CommonConfig.GetNewMailGap()) && ModelManager_1.ModelManager.MailModel.IfNeedShowNewMail() ? (ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(e), ModelManager_1.ModelManager.MailModel.SaveShowNewMailMap(); ModelManager_1.ModelManager.MailModel.LastTimeShowNewMailTipsTime = Time_1.Time.NowSeconds) : !r && ModelManager_1.ModelManager.MailModel.IfNeedShowNewMail() && ModelManager_1.ModelManager.MailModel.SaveShowNewMailMap())
};
MailController.Obm = (e, r) =>
{
    _a.SelectedMail(ModelManager_1.ModelManager.MailModel.GetMailInstanceById(e))
};
MailController.Gbm = (e, r) =>
{
    _a.RequestPickAttachment(e, r)
};
MailController.Fbm = e =>
{
    _a.RequestDeleteMail(e)
};
//# sourceMappingURL=MailController.js.map
