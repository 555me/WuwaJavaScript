"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlatformSdkOpenHarmony = exports.OpenHarmonySdkParam = exports.AndroidSdkRePointSt = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
ue_1 = require("ue");
Json_1 = require("../../../Core/Common/Json");
Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
BaseConfigController_1 = require("../../../Launcher/BaseConfig/BaseConfigController");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
KuroSdkData_1 = require("../KuroSdkData");
KuroSdkDefine_1 = require("../KuroSdkDefine");
PlatformSdkBase_1 = require("./PlatformSdkBase");
WEBVIEWCD = 5e3;
GETINFODELAY = 1e4;
class AndroidSdkRePointSt extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.showRed = !1
    }
}
exports.AndroidSdkRePointSt = AndroidSdkRePointSt;
class OpenHarmonySdkParam extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.channelId = "";
        this.channelName = "";
        this.channelOp = "";
        this.projectId = "";
        this.did = "";
        this.jyDid = "";
        this.accessToken = "";
        this.gameId = "";
        this.appChannelId = "";
        this.oaid = ""
    }
}
exports.OpenHarmonySdkParam = OpenHarmonySdkParam;
class OpenCustomerServiceParamOpenHarmony extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.IsLogin = "";
        this.FromLogin = "";
        this.RoleId = "";
        this.ServerId = "";
        this.IsLandscape = "";
        this.ExtendsInfo = []
    }
}
class PlatformSdkOpenHarmony extends PlatformSdkBase_1.PlatformSdkBase
{
    constructor()
    {
        super(...arguments);
        this.VZv = void 0;
        this.AnnounceRedPointCallBack = e =>
        {
            e = Json_1.Json.Parse(e);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "公告红点", ["data", e]), ControllerHolder_1.ControllerHolder.KuroSdkController.SetPostWebViewRedPointState(e.showRed), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SdkPostWebViewRedPointRefresh)
        };
        this.CustomerServiceResultCallBack = e =>
        {
            var r = e.split(",");
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "当前客服红点数量", ["result", e]), 1 < r?.length && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "当前客服红点数量", ["num", r[1]]); this.CurrentCustomerShowState = 0 < Number(r[1])), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SdkCustomerRedPointRefresh)
        }
    }
    BindSpecialEvent()
    {
        ue_1.KuroSDKManager.Get().AnnounceRedPointDelegate.Clear(), ue_1.KuroSDKManager.Get().AnnounceRedPointDelegate.Add(this.AnnounceRedPointCallBack), ue_1.KuroSDKManager.Get().CustomerServiceResultDelegate.Clear(), ue_1.KuroSDKManager.Get().CustomerServiceResultDelegate.Add(this.CustomerServiceResultCallBack)
    }
    OnInit()
    {
        ue_1.KuroSDKManager.GetBasicInfo().bIsValid = !1, TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.CurrentDid = ue_1.KuroSDKManager.GetBasicInfo().DeviceId, cpp_1.FCrashSightProxy.SetCustomData("SdkDeviceId"; this.CurrentDid), cpp_1.FCrashSightProxy.SetCustomData("SdkOaid"; this.GetOaid()), cpp_1.FCrashSightProxy.SetCustomData("SdkJyId"; this.GetJyDid()), cpp_1.FCrashSightProxy.SetCustomData("SdkChannelId"; this.GetChannelId())
        }, GETINFODELAY)
    }
    SdkOpenUrlWnd(e, r, o, t; n = !0)
    {
        if (0 !== this.LastOpenTime && Time_1.Time.Now - this.LastOpenTime <= WEBVIEWCD) return void ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("InDisplayCd");
        this.LastOpenTime = Time_1.Time.Now;
        var s = new KuroSdkData_1.OpenWebViewParamAndroid;
        s = (s.title = e; s.url = r; s.isLandscape = o; s.transparent = t; s.webAccelerated = n; s.identifier = KuroSdkDefine_1.DEFAULTWEBVIEWIDENTIFIER; s.showInDialog = !1, Json_1.Json.Stringify(s));
        ue_1.KuroSDKManager.OpenWebView(e, r, o, t, n, KuroSdkDefine_1.DEFAULTWEBVIEWIDENTIFIER, s)
    }
    OpenFeedback()
    {
        var e;
        r = BaseConfigController_1.BaseConfigController.GetFeedBackUrl();
        r ? (e = this.GetFeedBackOpenUrl(), ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() ? this.OpenWebView(r.title, e, !0, !1, !0, KuroSdkDefine_1.DEFAULTWEBVIEWIDENTIFIER) : UE.KismetSystemLibrary.LaunchURL(e)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "CDN没有反馈配置")
    }
    OpenWebView(e, r, o, t, n, s)
    {
        if (0 !== this.LastOpenTime && Time_1.Time.Now - this.LastOpenTime <= WEBVIEWCD) return void ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("InDisplayCd");
        this.LastOpenTime = Time_1.Time.Now;
        var i = new KuroSdkData_1.OpenWebViewParamAndroid;
        i = (i.title = e; i.url = r; i.isLandscape = o; i.transparent = t; i.webAccelerated = n; i.identifier = s; i.showInDialog = !1, Json_1.Json.Stringify(i));
        ue_1.KuroSDKManager.OpenWebView(e, r, o, t, n, s, i)
    }
    CloseWebView(e)
    {
        e = JSON.stringify(
        {
            identifier: e
        });
        ue_1.KuroSDKManager.CloseWebView(e)
    }
    HZv()
    {
        var e;
        return this.VZv || (e = ue_1.KuroSDKManager.GetSdkParams(""); this.VZv = Json_1.Json.Parse(e); this.VZv) || Log_1.Log.CheckError() && Log_1.Log.Error("KuroSdk", 28, "GetSdkParamData parse failed", ["data", e]);
        this.VZv
    }
    GetChannelId()
    {
        return this.HZv()?.channelId ?? ""
    }
    GetGameId()
    {
        return this.HZv()?.gameId ?? ""
    }
    GetChannelName()
    {
        return this.HZv()?.channelName ?? ""
    }
    GetDid()
    {
        return this.HZv()?.did ?? ""
    }
    GetAppChannelId()
    {
        return this.HZv()?.appChannelId ?? ""
    }
    GetOaid()
    {
        return this.HZv()?.oaid ?? ""
    }
    GetJyDid()
    {
        return this.HZv()?.jyDid ?? ""
    }
    GetAccessToken()
    {
        return this.HZv()?.accessToken ?? ""
    }
    SetFont()
    {
        var e = new KuroSdkData_1.SetFontParamOpenHarmony;
        r = ModelManager_1.ModelManager.KuroSdkModel.GetCurrentFontName();
        o = "Font/" + ModelManager_1.ModelManager.KuroSdkModel.GetDeviceFontAsset();
        r = (e.fontName = r; e.fontPath = o, Json_1.Json.Stringify(e));
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "SetFont", ["json", r]), ue_1.KuroSDKManager.SetFont(r)
    }
    GetCustomServerExtendsInfo()
    {
        var e = new KuroSdkData_1.OpenCustomerServiceExtendsInfoData;
        return e.key = "version";
        e.label = "version";
        e.value = BaseConfigController_1.BaseConfigController.GetP4Version(), JSON.stringify([e])
    }
    OpenCustomerService(e)
    {
        var r = ModelManager_1.ModelManager.LoginModel;
        o = new OpenCustomerServiceParamOpenHarmony;
        e = (o.IsLogin = r.IsSdkLoggedIn() ? "1" : "0"; o.FromLogin = e.toString(); o.RoleId = this.GetCustomServerRoleId(); o.ServerId = r.GetServerId() ?? ""; o.IsLandscape = "1"; o.ExtendsInfo = Json_1.Json.Parse(this.GetCustomServerExtendsInfo()) ?? [], Json_1.Json.Stringify(o));
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "AndroidCustomerService", ["json", e]), ue_1.KuroSDKManager.OpenCustomerService(e)
    }
    SdkPay(e)
    {
        var r;
        ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() && (r = this.bSe(); r = this.qSe(e, r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "OpenHarmonyPayment", ["json", r], ["paymentInfo", e]), ue_1.KuroSDKManager.KuroSDKEvent(8, r))
    }
    SdkCreateRole()
    {
        var e;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "上报创建新角色"), ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() && (e = this.GetCreateRoleInfo(), ue_1.KuroSDKManager.KuroSDKEvent(3, e))
    }
    GetCreateRoleInfo()
    {
        var e = ModelManager_1.ModelManager.LoginModel;
        r = new KuroSdkData_1.RoleInfoSdk;
        return r.RoleId = this.GetRoleId();
        r.RoleName = e.GetPlayerName() ? e.GetPlayerName() : "";
        r.ServerId = e.GetServerId() ? e.GetServerId() : "";
        r.ServerName = e.GetServerName() ? e.GetServerName() : "";
        r.RoleLevel = "1";
        r.VipLevel = "0";
        r.PartyName = " ";
        r.RoleCreateTime = e.GetCreatePlayerTime().toString() ? e.GetCreatePlayerTime().toString() : "";
        r.BalanceLevelOne = "0";
        r.BalanceLevelTwo = "0";
        r.SumPay = "0";
        r.gameName = "AKI";
        r.gameVersion = "0.0.0";
        r.RoleAvatar = "";
        r.ChannelUserId = e.GetSdkLoginConfig()?.Uid ? e.GetSdkLoginConfig().Uid.toString() : "0";
        r.GameUserId = e.GetSdkLoginConfig()?.UserName ? e.GetSdkLoginConfig().UserName.toString() : "0", Json_1.Json.Stringify(r) ?? ""
    }
    bSe()
    {
        var e = ModelManager_1.ModelManager.FunctionModel;
        r = ModelManager_1.ModelManager.LoginModel;
        o = new KuroSdkData_1.AndroidSdkPayRole;
        return o.roleId = this.GetRoleId();
        o.roleName = e.GetPlayerName() ? e.GetPlayerName() : "";
        o.roleLevel = e.GetPlayerLevel() ? e.GetPlayerLevel().toString() : "1";
        o.serverId = r.GetServerId() ? r.GetServerId() : "";
        o.serverName = r.GetServerName() ? r.GetServerName() : "";
        o.vipLevel = "0";
        o.partyName = " ";
        o.setBalanceLevelOne = "0";
        o.setBalanceLevelTwo = "0", o
    }
    qSe(e, r)
    {
        var o = new KuroSdkData_1.PayInfoAndroid;
        o.cpOrderId = e.cpOrderId.toString();
        o.callbackUrl = e.callbackUrl.toString();
        o.product_id = e.product_id.toString();
        o.goodsName = e.goodsName.toString();
        o.goodsDesc = e.goodsDesc.toString();
        o.currency = e.currency.toString();
        o.extraParams = e.extraParams?.toString();
        let t = Json_1.Json.Stringify(o);
        t = (t = t.replace("}", ",")) + StringUtils_1.StringUtils.Format('"price":{0}', e.price.toString()) + "}";
        o = Json_1.Json.Stringify(r);
        e = StringUtils_1.StringUtils.Format('{"RoleInfo":{0},"OrderInfo":{1}}', o, t);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "SdkJson", ["sdkJson", e]), e ?? ""
    }
    Share(e, r)
    {
        e = Json_1.Json.Stringify(e);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "Share", ["json", e], ["imagePath", r]), UE.KuroSDKStaticLibrary.Share(r, e)
    }
    ShareTexture(e, r)
    {
        e = Json_1.Json.Stringify(e);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "Share", ["json", e], ["imagePath", r]), UE.KuroSDKStaticLibrary.Share(r, e)
    }
    OnShareResult(e, r, o)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "OnShareResult", ["code", e], ["platform", r], ["msg", o]);
        0 === e ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnShareResult, !0) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnShareResult, !1)
    }
}
exports.PlatformSdkOpenHarmony = PlatformSdkOpenHarmony;
//# sourceMappingURL=PlatformSdkOpenHarmony.js.map
