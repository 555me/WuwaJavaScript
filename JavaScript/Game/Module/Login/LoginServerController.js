"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LoginServerController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Json_1 = require("../../../Core/Common/Json");
Log_1 = require("../../../Core/Common/Log");
Http_1 = require("../../../Core/Http/Http");
BaseConfigController_1 = require("../../../Launcher/BaseConfig/BaseConfigController");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
PublicUtil_1 = require("../../Common/PublicUtil");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
LoginDefine_1 = require("./Data/LoginDefine");
LoginGatewayController_1 = require("./LoginGatewayController");
LoginServerModel_1 = require("./LoginServerModel");
ICMP_TIME_OUT = 2;
class LoginServerController extends UiControllerBase_1.UiControllerBase
{
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, LoginServerController.yEi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGetPlayerBasicInfo, LoginServerController.IEi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerLevelChanged, LoginServerController.TEi)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, LoginServerController.yEi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGetPlayerBasicInfo, LoginServerController.IEi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerLevelChanged, LoginServerController.TEi)
    }
    static OnInit()
    {
        return LoginServerController.IcmpPingCallBack = (0, puerts_1.toManualReleaseDelegate)(LoginServerController.D3t), !0
    }
    static PingAllRegion()
    {
        var e;
        ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() && ControllerHolder_1.ControllerHolder.KuroSdkController.GetIfGlobalSdk() && ((e = ModelManager_1.ModelManager.LoginServerModel.GetLoginServersByClientRegion()).forEach(e =>
        {
            ModelManager_1.ModelManager.LoginServerModel.AddRegionPingValue(e, LoginServerModel_1.DEFAULTPING)
        }), e.forEach(e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "尝试ping", ["ipAddress", e.PingUrl]), UE.KuroStaticLibrary.IcmpPing(e.PingUrl, ICMP_TIME_OUT, LoginServerController.IcmpPingCallBack)
        }))
    }
    static PingGAR()
    {
        var e = BaseConfigController_1.BaseConfigController.GetGARUrl();
        if (e && "" !== e)
        {
            const r = e.replace(/^https?:\/\//, "").split("/")[0].split(":")[0];
            LoginGatewayController_1.LoginGatewayController.ResolveHostToIp(r).then(e =>
            {
                "" === e ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("KuroSdk", 28, "GAR域名解析失败", ["domain", r]) : (LoginServerController.PkM = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "尝试ping GAR", ["ipAddress", e]), UE.KuroStaticLibrary.IcmpPing(e, ICMP_TIME_OUT, LoginServerController.IcmpPingCallBack))
            })
        }
    }
    static TryGetServerPlayerInfo()
    {
        var e = ModelManager_1.ModelManager.LoginServerModel;
        r = ModelManager_1.ModelManager.LoginModel;
        ControllerHolder_1.ControllerHolder.LoginController.IsGlobalSdkLoginMode() && LoginServerController.GetLoginPlayerInfo(1; r.GetSdkLoginConfig()?.Uid ?? ""; r.GetSdkLoginConfig()?.UserName ?? ""; r.GetSdkLoginConfig()?.Token ?? ""; e.GetCurrentArea())
    }
    static GetLoginPlayerInfo(e, r, o, n, l)
    {
        "" !== r && "" !== n && (e = PublicUtil_1.PublicUtil.GetGARUrl(e, r, o, n, l), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "获得GetLoginPlayerInfo", ["url", e]), e ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "获得登录玩家数据", ["http", e]), Http_1.Http.Get(e, void 0; this.LEi)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "没有GetLoginPlayerInfo"))
    }
    static OnClear()
    {
        return LoginServerController.IcmpPingCallBack && ((0, puerts_1.releaseManualReleaseDelegate)(LoginServerController.D3t); LoginServerController.IcmpPingCallBack = void 0), !(LoginServerController.PkM = "")
    }
}(exports.LoginServerController = LoginServerController).IcmpPingCallBack = void 0;
LoginServerController.PkM = "";
LoginServerController.yEi = () =>
{
    ModelManager_1.ModelManager.LoginServerModel.CurrentSelectServerData && ModelManager_1.ModelManager.LoginServerModel.SaveFirstLogin(ModelManager_1.ModelManager.LoginModel.GetSdkLoginConfig()?.Uid ?? "", ModelManager_1.ModelManager.LoginServerModel.CurrentSelectServerData)
};
LoginServerController.IEi = () =>
{
    ModelManager_1.ModelManager.LoginServerModel.CurrentSelectServerData && ModelManager_1.ModelManager.LoginServerModel.SaveLocalRegionLevel(ModelManager_1.ModelManager.LoginModel.GetSdkLoginConfig()?.Uid ?? "", ModelManager_1.ModelManager.LoginServerModel.CurrentSelectServerData.Region, ModelManager_1.ModelManager.FunctionModel.GetPlayerLevel())
};
LoginServerController.TEi = (e, r, o, n, l, t, i) =>
{
    ModelManager_1.ModelManager.LoginServerModel.CurrentSelectServerData && ModelManager_1.ModelManager.LoginServerModel.SaveLocalRegionLevel(ModelManager_1.ModelManager.LoginModel.GetSdkLoginConfig()?.Uid ?? "", ModelManager_1.ModelManager.LoginServerModel.CurrentSelectServerData.Region, r)
};
LoginServerController.D3t = (e, r) =>
{
    var o;
    e === LoginServerController.PkM ? (LoginServerController.PkM = "", (o = new LoginDefine_1.GARPingResult).IpAddress = e; o.Time = r; o = JSON.stringify(o); ModelManager_1.ModelManager.LoginModel.GarPingResults = o, Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "IcmpGARCallBack", ["ipAddress", e], ["time", r])) : (ControllerHolder_1.ControllerHolder.KuroSdkController.GetIfGlobalSdk() && ModelManager_1.ModelManager.LoginServerModel.RefreshIpPing(e, r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "IcmpCallBack", ["ipAddress", e], ["time", r]))
};
LoginServerController.LEi = (e, r, o) =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 28, "获取SetLoginPlayerInfoData", ["data", o]);
    200 === r && (r = Json_1.Json.Parse(o)) && (0 !== r.Code ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 28, "SetLoginPlayerInfoData Code失败", ["Code id", r.Code]) : 0 !== r.SdkLoginCode ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 28, "SetLoginPlayerInfoData SdkLoginCode失败", ["SdkLoginCode id", r.SdkLoginCode]) : (ModelManager_1.ModelManager.LoginServerModel.SetPlayerLoginInfo(r.UserId, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGetLoginPlayerInfo)))
};
//# sourceMappingURL=LoginServerController.js.map
