"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ErrorCodeController = void 0;
const Cpp = require("cpp");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
Macro_1 = require("../../../Core/Preprocessor/Macro");
BaseConfigController_1 = require("../../../Launcher/BaseConfig/BaseConfigController");
PublicUtil_1 = require("../../Common/PublicUtil");
GlobalData_1 = require("../../GlobalData");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
LoginModel_1 = require("../Login/LoginModel");
LogReportController_1 = require("../LogReport/LogReportController");
LogReportDefine_1 = require("../LogReport/LogReportDefine");
ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController");
class MessageDecodeData extends LogReportDefine_1.CommonLogData
{
    constructor()
    {
        super();
        this.event_id = "1022";
        this.i_kcp_conv = 0;
        this.i_seq_no = 0;
        this.i_message_id = 0;
        this.i_crc = 0;
        this.i_error_code = 0;
        this.s_channel_id = "";
        this.s_client_ip = "";
        this.s_before_hexdump = "";
        this.s_after_hexdump = ""
    }
}
class ErrorCodeController extends UiControllerBase_1.UiControllerBase
{
    static OnInit()
    {
        return Net_1.Net.SetExceptionHandle(ErrorCodeController.X5t), Cpp.FKuroPuertsBridget.RegisterSeriousErrorCallback(this.OpenConfirmBoxByText), !0
    }
    static OnClear()
    {
        return Cpp.FKuroPuertsBridget.RegisterSeriousErrorCallback(this.OpenConfirmBoxByText), !0
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(23909; this.$5t), Net_1.Net.Register(15239; this.Y5t)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(23909), Net_1.Net.UnRegister(15239)
    }
    static OpenErrorCodeScrollingTipsView(r, o)
    {
        var e = ConfigManager_1.ConfigManager.ErrorCodeConfig.GetTextByErrorId(r);
        r = (r === Protocol_1.Aki.Protocol.Q4n.Proto_PropRewardTips && (r = o[0], o[0] = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexLocalName(Number(r))), ErrorCodeController.J5t(e, o));
        ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(r), Info_1.Info.IsBuildDevelopmentOrDebug && Log_1.Log.CheckError() && Log_1.Log.Error("ErrorCode", 10, "服务器错误信息", ["error", r], ["errorParams", o])
    }
    static OpenErrorCodeTipView(o, e; t = void 0; n = !0; i = !0)
    {
        if (o !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrorBanInteractEntity)
        {
            var l = ConfigManager_1.ConfigManager.ErrorCodeConfig;
            C = l.GetTextByErrorId(o);
            let r = ErrorCodeController.J5t(C, t);
            C = l.IsTipsOnly(o);
            l = BaseConfigController_1.BaseConfigController.GetPackageConfigOrDefault(LoginModel_1.STREAM) === LoginModel_1.STREAM_MAINLINE;
            if (n && ErrorCodeController.IsErrorCodeOpen)
            {
                if (C && !l) return Macro_1.NOT_SHIPPING_ENVIRONMENT && i && (r = ErrorCodeController.ljg(e, o, r)), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(9, void 0, void 0, [r]), void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("ErrorCode", 8, "服务器错误信息", ["error", r], ["errorCode", o], ["errorParams", t]));
                i && (r = ErrorCodeController.ljg(e, o, r));
                n = new ConfirmBoxDefine_1.ConfirmBoxDataNew(33);
                n.SetTextArgs(r);
                n.ErrorCode = o, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(n)
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("ErrorCode", 8, "服务器错误信息", ["error", r], ["errorCode", o], ["errorParams", t])
        }
    }
    static ljg(r, o, e)
    {
        return 0 < r ? `[${r}][${o}]:` + e : `[-][${o}]:` + e
    }
    static LogOnlyErrorCode(r; o = void 0)
    {
        var e = ConfigManager_1.ConfigManager.ErrorCodeConfig.GetTextByErrorId(r);
        r = `[${r}]:` + ErrorCodeController.J5t(e, o);
        Log_1.Log.CheckError() && Log_1.Log.Error("ErrorCode", 8, "服务器错误信息", ["error", r], ["errorParams", o])
    }
    static J5t(r, o)
    {
        let e = r;
        if (o)
            for (let r = 0; r < o.length; r++)
            {
                var t = o[r];
                n = `{${r}}`;
                e = e.split(n).join(t)
            }
        return e
    }
    static OpenLoginStatusCodeTipView(r)
    {
        ErrorCodeController.IsErrorCodeOpen && this.OpenErrorCodeTipView(r, 0), Log_1.Log.CheckError() && Log_1.Log.Error("ErrorCode", 8, "Http登录返回错误码", ["code", r])
    }
    static OpenConfirmBoxByTextId(r)
    {
        var o;
        ErrorCodeController.IsErrorCodeOpen && (r = ConfigManager_1.ConfigManager.TextConfig.GetTextById(r), (o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(33)).SetTextArgs(r); o.NotAddChildToTopStackView = !0, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o))
    }
    static OpenConfirmBoxByTextIdNew(r)
    {
        var r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r);
        o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(33);
        o.SetTextArgs(r);
        o.NotAddChildToTopStackView = !0, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)
    }
    static CheckErrorCode(r, o; e = !0)
    {
        return !r || r.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (Log_1.Log.CheckInfo() && Log_1.Log.Info("ErrorCode", 70, "CheckErrorCode", ["ErrorCode", r.Q4n], ["MsgId", o]), e && this.OpenErrorCodeTipView(r.Q4n, o), !0)
    }
}
exports.ErrorCodeController = ErrorCodeController, (_a = ErrorCodeController).IsErrorCodeOpen = !0, ErrorCodeController.$5t = r =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Net", 31, "服务端通知客户端消息解码失败:", ["notify", r]);
    var o = new MessageDecodeData;
    o.s_channel_id = r.VVn;
    o.i_kcp_conv = r.Dbs;
    o.i_error_code = r.Cvs;
    o.i_seq_no = r.Abs;
    o.s_client_ip = PublicUtil_1.PublicUtil.GetLocalHost(), [o.i_message_id, o.i_crc, o.s_before_hexdump, o.s_after_hexdump] = Net_1.Net.GetCachedMessageData(r.Abs), LogReportController_1.LogReportController.LogReport(o)
};
ErrorCodeController.Y5t = r =>
{
    var o, e;
    t = r.lvs;
    n = r.Q4n;
    if (Macro_1.NOT_SHIPPING_ENVIRONMENT)
    {
        if (GlobalData_1.GlobalData.IsPlayInEditor && n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrServerConfigReload) return void((o = ConfigManager_1.ConfigManager.ErrorCodeConfig.GetConfigByCode(n)) && ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(33)).SetTextArgs(o.DebugText); e.ErrorCode = n, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)));
        if (r.p3d) return o = ConfigManager_1.ConfigManager.ErrorCodeConfig.GetTextByErrorId(n);
        e = ErrorCodeController.J5t(o, t), (r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(33)).SetTextArgs(e);
        r.ErrorCode = n, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r), void(Log_1.Log.CheckInfo() && Log_1.Log.Info("ErrorCode", 88, "服务端通知客户端展示错误弹窗", ["errorCode", n], ["errorParams", t], ["showText", e]))
    }
    ErrorCodeController.OpenErrorCodeScrollingTipsView(n, t)
};
ErrorCodeController.X5t = (r, o, e, t, n) =>
{
    o === Protocol_1.Aki.Protocol.Q4n.Proto_MsgFunctionClose ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("FunctionClose")), Log_1.Log.CheckInfo() && Log_1.Log.Info("ErrorCode", 38, "服务器异常: 功能关闭", ["errorCode", o], ["RpcId", r], ["msgId", e], ["message", t], ["errorMessage", n])) : (Info_1.Info.IsBuildShipping || _a.OpenErrorCodeTipView(o, e), Log_1.Log.CheckError() && Log_1.Log.Error("ErrorCode", 8, "服务器异常", ["errorCode", o], ["RpcId", r], ["msgId", e], ["message", t], ["errorMessage", n]))
};
ErrorCodeController.OpenConfirmBoxByText = r =>
{
    var o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(33);
    o.SetTextArgs(r), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)
};
//# sourceMappingURL=ErrorCodeController.js.map
