"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlatformXSXGlobal = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
ue_1 = require("ue");
Info_1 = require("../../../Core/Common/Info");
Json_1 = require("../../../Core/Common/Json");
LanguageSystem_1 = require("../../../Core/Common/LanguageSystem");
Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
Http_1 = require("../../../Core/Http/Http");
LauncherStorageLib_1 = require("../../../Launcher/Util/LauncherStorageLib");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
PublicUtil_1 = require("../../Common/PublicUtil");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
KuroSdkData_1 = require("../KuroSdkData");
KuroSdkDefine_1 = require("../KuroSdkDefine");
PlatformSdkBase_1 = require("./PlatformSdkBase");
WEBVIEWCD = 5e3;
class XSXSdkRedPointSt extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.data = "";
        this.error = 0;
        this.type = ""
    }
}
class XSXSdkRedPointContentSt extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.showRed = !1
    }
}
class XSXSdkCustomerServiceSt extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.data = "";
        this.error = 0;
        this.type = ""
    }
}
class XSXSdkCustomerServiceContentSt extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.cuid = 0;
        this.isreddot = 0
    }
}
class XSXSdkQueryProductSt extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.data = void 0;
        this.error = 0;
        this.type = ""
    }
}
class XSXSdkProductContentSt
{
    constructor()
    {
        this.channelGoodsId = "";
        this.currency = "";
        this.currencyCode = "";
        this.goodsId = "";
        this.name = "";
        this.price = 0
    }
}
class XSXPaymentSt extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.data = "";
        this.error = 0;
        this.type = ""
    }
}
class XSXGetCollectionsIdParamSt extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.func = "GetXboxCollectionsId";
        this.params = {}
    }
}
class XSXGetCollectionsIdResultSt
{
    constructor()
    {
        this.collectionsId = ""
    }
}
class XSXGetCollectionsIdSt extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.result = void 0;
        this.msg = "";
        this.code = 0
    }
}
class XboxPendingJoinSessionInfo
{
    constructor()
    {
        this.userId = "";
        this.playerSession = ""
    }
}
class XboxPermissionCheckResultSt
{
    constructor()
    {
        this.Permission = 0;
        this.Result = !1
    }
}
class PlatformXSXGlobal extends PlatformSdkBase_1.PlatformSdkBase
{
    constructor()
    {
        super(...arguments);
        this.YA0 = 0n;
        this.zA0 = void 0;
        this.JB0 = void 0;
        this.JA0 = void 0;
        this.sTv = new Map;
        this.oAy = new Map;
        this.ZB0 = "";
        this.OnAnnounceInitCallBack = e =>
        {};
        this.AnnounceRedPointCallBack = e =>
        {
            e = Json_1.Json.Parse(e);
            e = Json_1.Json.Parse(e.data);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 82, "公告红点", ["data", e]), ControllerHolder_1.ControllerHolder.KuroSdkController.SetPostWebViewRedPointState(e.showRed), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SdkPostWebViewRedPointRefresh)
        };
        this.OnLoginCallBack = e =>
        {
            this.QueryExternalAchievement()
        };
        this.CustomerServiceResultCallBack = e =>
        {
            var t = Json_1.Json.Parse(e);
            r = Json_1.Json.Parse(t.data);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 82, "当前客服红点数量", ["result", e]), t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 82, "当前客服红点数量", ["num", r.isreddot]); this.CurrentCustomerShowState = 0 < r.isreddot), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SdkCustomerRedPointRefresh)
        };
        this.ZA0 = void 0;
        this.eU0 = void 0;
        this.tU0 = e =>
        {
            var t;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "XboxGameInviteCallback", ["inviteInfo", e]), e.bHasInvite && (t = e.InvitedXuid.toString(); e = e.ConnectionString; this.ZA0 ? this.ZA0(t, e) : (this.eU0 = new XboxPendingJoinSessionInfo; this.eU0.userId = t; this.eU0.playerSession = e))
        };
        this.iU0 = (e, t) =>
        {
            if (e)
            {
                var r = t.Num();
                for (let e = 0; e < r; e++)
                {
                    var o = t.Get(e);
                    i = new KuroSdkData_1.AchievementContentData;
                    i.AchievementId = o.Id;
                    i.Progress = 1 === o.ProgressState ? 100 : 0;
                    this.AchievementMap.set(o.Id, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "Achievement", ["Id", o.Id], ["Progress", o.ProgressState])
                }
            }
        };
        this.ek0 = e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "CheckXboxPermission", ["result", e]);
            var t = this.tk0(e.Permission);
            r = e.TargetXuid.toString() + t.toString();
            o = this.ik0.get(r);
            o = (o && (o(e.bIsAllowed); this.ik0.delete(r)); this.rk0.get(e.TargetXuid.toString()));
            if (o)
                for (const i of o)
                    if (i.Permission === t)
                    {
                        i.Result = e.bIsAllowed;
                        break
                    }
        };
        this.rk0 = new Map;
        this.ik0 = new Map
    }
    OnInit()
    {
        this.CurrentDid = ue_1.KuroSDKManager.GetBasicInfo().DeviceId, cpp_1.FCrashSightProxy.SetCustomData("SdkDeviceId"; this.CurrentDid), cpp_1.FCrashSightProxy.SetCustomData("SdkChannelId"; this.GetChannelId())
    }
    BindSpecialEvent()
    {
        ue_1.KuroSDKManager.Get().AnnounceInitDelegate.Clear(), ue_1.KuroSDKManager.Get().AnnounceInitDelegate.Add(this.OnAnnounceInitCallBack), ue_1.KuroSDKManager.Get().AnnounceRedPointDelegate.Clear(), ue_1.KuroSDKManager.Get().AnnounceRedPointDelegate.Add(this.AnnounceRedPointCallBack), ue_1.KuroSDKManager.Get().CustomerServiceResultDelegate.Clear(), ue_1.KuroSDKManager.Get().CustomerServiceResultDelegate.Add(this.CustomerServiceResultCallBack), ue_1.KuroSDKManager.Get().OnLoginDelegate.Clear(), ue_1.KuroSDKManager.Get().OnLoginDelegate.Add(this.OnLoginCallBack);
        this.JA0 = (0, puerts_1.toManualReleaseDelegate)(this.tU0);
        var e = UE.KuroStaticXSXLibrary.RegisterForXboxGameInviteEventWithCallback(this.JA0);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "RegisterForXboxGameInviteEventWithCallback", ["result", e]);
        this.zA0 = (0, puerts_1.toManualReleaseDelegate)(this.iU0), UE.KuroStaticXSXLibrary.RegisterXboxAchievementsCallback(this.zA0);
        this.JB0 = (0, puerts_1.toManualReleaseDelegate)(this.ek0);
        this.ok0();
        this.QueryExternalAchievement();
        this.nAy()
    }
    OpenWebView(e, t, r, o, i, s)
    {
        let n = !1;
        o && (n = !0);
        var u = new KuroSdkData_1.OpenWebViewParamWindows;
        u = (u.title = e; u.url = t; u.transparent = o; u.titlebar = n; u.innerbrowser = !0; u.webAccelerated = i; u.identifier = s, Json_1.Json.Stringify(u));
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "OpenWebView", ["sdkJson", u ?? ""]), ue_1.KuroSDKManager.OpenWebView(e, t, r, o, i, s, u)
    }
    GetSdkOpenUrlWndInfo(e, t)
    {
        var r = new KuroSdkData_1.OpenSdkUrlWndParamWindows;
        e = (r.title = e; r.url = t, Json_1.Json.Stringify(r));
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "SdkJson", ["sdkJson", e ?? ""]), e
    }
    SdkExit()
    {
        cpp_1.KuroApplication.ExitWithReason(!1, "SdkExit")
    }
    InitializePostWebView()
    {
        var e = this.GetCurrentSelectServerId();
        t = new KuroSdkData_1.InitializePostWebViewParam;
        e = (t.language = LanguageSystem_1.LanguageSystem.PackageLanguage; t.cdn = [`${PublicUtil_1.PublicUtil.GetNoticeBaseUrl()}/gamenotice/${PublicUtil_1.PublicUtil.GetGameId()}/`]; t.serverId = e, Json_1.Json.Stringify(t));
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "初始化公告", ["json", e]), ue_1.KuroSDKManager.KuroSDKEvent(10, e)
    }
    SdkPay(e)
    {
        var t;
        ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() && (t = KuroSdkData_1.KuroSdkControllerTool.GetSdkPayRoleInfo(); t = this.qSe(e, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 82, "XSXPayment", ["json", t], ["paymentInfo", e]), ue_1.KuroSDKManager.KuroSDKEvent(8, t))
    }
    qSe(e, t)
    {
        var r = new KuroSdkData_1.PayInfoXSXGlobal;
        e = (r.goodsId = e.product_id.toString(), Json_1.Json.Stringify(r));
        return e
    }
    OpenCustomerService(e)
    {
        var t = ModelManager_1.ModelManager.LoginModel;
        r = new KuroSdkData_1.OpenCustomerServiceParamWindows;
        t = (r.islogin = t.IsSdkLoggedIn(); r.from = e; r.roleId = this.GetCustomServerRoleId(); r.extendsInfo = this.GetCustomServerExtendsInfo(), Json_1.Json.Stringify(r));
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "WindowsCustomerService", ["json", t]), ue_1.KuroSDKManager.OpenCustomerService(t)
    }
    SdkCreateRole()
    {
        var e;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "上报创建新角色"), ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() && (e = this.tye(), ue_1.KuroSDKManager.KuroSDKEvent(3, e))
    }
    SdkSelectRole()
    {
        var e;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "上报选择角色"), ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() && (e = this.ZSe(), ue_1.KuroSDKManager.KuroSDKEvent(2, e))
    }
    SdkLevelUpRole()
    {
        var e;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "上报角色升级"), ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() && (e = this.ZSe(), ue_1.KuroSDKManager.KuroSDKEvent(4, e))
    }
    tye()
    {
        var e = ModelManager_1.ModelManager.LoginModel;
        t = new KuroSdkData_1.RoleInfoWindows;
        e = (t.roleId = this.GetRoleId(); t.roleName = e.GetPlayerName() ? e.GetPlayerName() : ""; t.serverId = e.GetServerId() ? e.GetServerId() : ""; t.serverName = e.GetServerName() ? e.GetServerName() : ""; t.roleLevel = "1"; t.vipLevel = "0"; t.partyName = " "; t.roleCreateTime = e.GetCreatePlayerTime() ? e.GetCreatePlayerTime() : ""; t.setBalanceLevelOne = "0"; t.setBalanceLevelTwo = "0"; t.setSumPay = "0", Json_1.Json.Stringify(t) ?? "");
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "SdkGetRoleInfo", ["data", e]), e
    }
    ZSe()
    {
        var e = ModelManager_1.ModelManager.FunctionModel;
        t = ModelManager_1.ModelManager.LoginModel;
        r = new KuroSdkData_1.RoleInfoWindows;
        t = (r.roleId = this.GetRoleId(); r.roleName = e.GetPlayerName() ? e.GetPlayerName() : ""; r.serverId = t.GetServerId() ? t.GetServerId() : ""; r.serverName = t.GetServerName() ? t.GetServerName() : ""; r.roleLevel = e.GetPlayerLevel() ? e.GetPlayerLevel().toString() : "1"; r.vipLevel = "0"; r.partyName = " "; r.roleCreateTime = ""; r.setBalanceLevelOne = e.GetPlayerCashCoin(); r.setBalanceLevelTwo = "0"; r.setSumPay = "0", Json_1.Json.Stringify(r) ?? "");
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "SdkGetRoleInfo", ["data", t]), t
    }
    OpenUserCenter()
    {
        ue_1.KuroSDKManager.BindAccount()
    }
    QueryProduct(t, e)
    {
        let r = "";
        var o = t.length;
        for (let e = 0; e < o; e++) r += t[e], e !== o - 1 && (r += ",");
        var i = new KuroSdkData_1.QueryProductInfoParamWindows;
        e = (i.goodsIds = r; i.payChannel = e, Json_1.Json.Stringify(i) ?? "");
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "QueryProduct", ["data", e]), ue_1.KuroSDKManager.QueryProductInfo(e)
    }
    OnQueryProduct(e)
    {
        e = Json_1.Json.Parse(e);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "windowsQueryProduct!.data", ["data", e.data]);
        const r = new Array;
        return e?.data?.forEach(e =>
        {
            var t = new PlatformSdkBase_1.QueryProductSt;
            t.ChannelGoodId = e.channelGoodsId;
            t.Currency = e.currency;
            t.CurrencyCode = e.currencyCode;
            t.GoodId = e.goodsId;
            t.Name = e.name;
            t.Price = e.price, r.push(t)
        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "OnQueryProduct", ["data", e]), r
    }
    SetFont()
    {
        var e = new KuroSdkData_1.SetFontParamWindows;
        t = ModelManager_1.ModelManager.KuroSdkModel.GetCurrentFontName();
        e.name = t;
        let r = ModelManager_1.ModelManager.KuroSdkModel.GetDeviceFontAsset();
        r = Info_1.Info.IsWinGDKPlatform() ? UE.BlueprintPathsLibrary.RootDir() + "Client/Binaries/WinGDK/ThirdParty/KrXboxPcSdk_Global/" + r : UE.BlueprintPathsLibrary.RootDir() + "Client/Binaries/XSX/ThirdParty/KrXsxSdk_Global/" + r;
        e.path = r;
        t = Json_1.Json.Stringify(e) ?? "";
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "SetFont", ["data", t]), ue_1.KuroSDKManager.SetFont(t)
    }
    GetChannelId()
    {
        return ue_1.KuroSDKManager.GetSdkParams("channel_id")
    }
    GetChannelName()
    {
        return ue_1.KuroSDKManager.GetSdkParams("channel_name")
    }
    GetGameId()
    {
        return ue_1.KuroSDKManager.GetSdkParams("project_id")
    }
    GetDid()
    {
        return ue_1.KuroSDKManager.GetSdkParams("did")
    }
    GetAccessToken()
    {
        return ue_1.KuroSDKManager.GetSdkParams("token")
    }
    SdkOpenUrlWnd(e, t, r, o; i = !0)
    {
        if (0 !== this.LastOpenTime && Time_1.Time.Now - this.LastOpenTime <= WEBVIEWCD) return void ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("InDisplayCd");
        this.LastOpenTime = Time_1.Time.Now;
        this.OpenWebView(e, t, r, o, i, "")
    }
    GetProtocolState()
    {
        return !0
    }
    OnPaymentCallBack(e, t, r)
    {
        let o = !1;
        0 === Json_1.Json.Parse(t)?.error && (o = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("KuroSdk", 28, "OnPaymentCallBack Windows Success"), r(o, t)
    }
    rU0()
    {
        var e;
        return 0n !== this.YA0 ? this.YA0 : (e = (0, puerts_1.$ref)(0n), UE.KuroStaticXSXLibrary.GetXboxDefaultUserHandle(e); e = (0, puerts_1.$unref)(e); this.YA0 = e)
    }
    GetThirdUserId()
    {
        var e = this.rU0();
        return UE.KuroStaticXSXLibrary.GetXboxUserId(e).UserId.toString()
    }
    GetOnlineId()
    {
        var e = this.rU0();
        return UE.KuroStaticXSXLibrary.GetXboxGamertagForDisplay(e, 3).Gamertag
    }
    OpenProfileCard(e)
    {
        var t = this.rU0();
        UE.KuroStaticXSXLibrary.ShowXboxPlayerProfileCard(t, BigInt(e))
    }
    nAy()
    {
        const e = t =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "CacheBlockList", ["result", t]), (0, puerts_1.releaseManualReleaseDelegate)(e);
            var r = t.Xuids.Num();
            for (let e = 0; e < r; e++)
            {
                var o = t.Xuids.Get(e);
                this.oAy.set(o.toString(), !0)
            }
        };
        var t = (0, puerts_1.toManualReleaseDelegate)(e);
        r = this.rU0();
        UE.KuroStaticXSXLibrary.GetXboxAvoidListAsync(r, t)
    }
    async GetSdkBlockingUser()
    {
        return Promise.resolve(this.oAy)
    }
    NeedCheckPlayOnly()
    {
        return !0
    }
    GetSdkFriendOnlyState()
    {
        var e = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.PlayStationFriendOnly);
        return e || !1
    }
    SaveSdkFriendOnlyState(e)
    {
        LauncherStorageLib_1.LauncherStorageLib.SetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey.PlayStationFriendOnly, e)
    }
    SupportSwitchFriendShowType()
    {
        return !0
    }
    NeedShowThirdPartyId()
    {
        return !0
    }
    CreatePlayerSession(e)
    {
        return e
    }
    GetSessionId(e)
    {
        return e
    }
    SetMultiPlayerActivity(e, t, r, o)
    {
        let i = "";
        s = "";
        1 !== o && (i = r; s = "WutheringWaves" + r);
        var n;
        u = this.GetThirdUserId();
        const a = e =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "CreateXboxMultiplayerActivityAsync", ["bSuccess", e]), (0, puerts_1.releaseManualReleaseDelegate)(a)
        };
        n = (0, puerts_1.toManualReleaseDelegate)(a), UE.KuroStaticXSXLibrary.SetXboxMultiplayerActivityAsync(this.rU0(), BigInt(u), i, t, e, s, o, !0, n), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "SetMultiPlayerActivity", ["currentPlayerCount", e], ["maxPlayerCount", t], ["playerSession", r], ["restriction", o])
    }
    GetMultiPlayerActivityInfo()
    {
        var e = this.rU0();
        t = this.GetThirdUserId();
        r = (0, puerts_1.$ref)("");
        o = (0, puerts_1.$ref)(0);
        i = (0, puerts_1.$ref)(0);
        s = (0, puerts_1.$ref)("");
        e = UE.KuroStaticXSXLibrary.GetXboxMultiplayerActivity(e, BigInt(t), r, o, i, s);
        t = (0, puerts_1.$unref)(r);
        r = (0, puerts_1.$unref)(o);
        o = (0, puerts_1.$unref)(i);
        i = (0, puerts_1.$unref)(s);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "GetXboxMultiplayerActivityInfo", ["connectionString", t]), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "GetXboxMultiplayerActivityInfo", ["maxPlayers", r]), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "GetXboxMultiplayerActivityInfo", ["currentPlayers", o]), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "GetXboxMultiplayerActivityInfo", ["groupId", i]), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "GetXboxMultiplayerActivityInfo", ["result", e])
    }
    LeaveMultiPlayerActivity()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "LeaveMultiPlayerActivity");
        var e;
        const t = e =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "LeaveMultiPlayerActivity", ["bSuccess", e]), (0, puerts_1.releaseManualReleaseDelegate)(t)
        };
        e = (0, puerts_1.toManualReleaseDelegate)(t), UE.KuroStaticXSXLibrary.DeleteXboxMultiplayerActivityAsync(this.rU0(), e)
    }
    CheckPrivilege(e)
    {
        var t;
        if (!0 === this.sTv.get(e)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "CheckXboxPrivilege cached true", ["privilege", e]), !0;
        let r = !1;
        o = 13;
        return 1 === e ? (r = !0; o = 13) : 2 === e ? (r = !0; o = 12) : 3 === e ? (r = !0; o = 11) : 4 === e && (r = !0; o = 0), !r || (t = UE.KuroStaticXSXLibrary.CheckXboxPrivilege(this.rU0(), o, 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "CheckXboxPrivilege", ["result", t]); t = t.bHasPrivilege; this.sTv.set(e, t), t)
    }
    ResolvePrivilege(e)
    {
        if (0 === e) return !0;
        if (!0 === this.sTv.get(e)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "ResolveXboxPrivilege cached true", ["privilege", e]), !0;
        let t = 13;
        1 === e ? t = 13 : 2 === e ? t = 12 : 3 === e ? t = 11 : 4 === e && (t = 0);
        var r = UE.KuroStaticXSXLibrary.ResolveXboxPrivilegeWithUi(this.rU0(), t, 0);
        return r && this.sTv.set(e, !0), r
    }
    JoinSessionBindFunction(e)
    {
        var t;
        this.ZA0 = e;
        this.eU0 && (
        {
            userId: e,
            playerSession: t
        } = this.eU0; this.eU0 = void 0; this.ZA0(e, t))
    }
    SupportSwitchFriendSearchByThirdPartyId()
    {
        return !0
    }
    OnClear()
    {
        this.JA0 && ((0, puerts_1.releaseManualReleaseDelegate)(this.tU0); this.JA0 = void 0), UE.KuroStaticXSXLibrary.UnregisterFromXboxGameInviteEvent();
        this.zA0 && ((0, puerts_1.releaseManualReleaseDelegate)(this.iU0); this.zA0 = void 0);
        this.JB0 && ((0, puerts_1.releaseManualReleaseDelegate)(this.ek0); this.JB0 = void 0), UE.KuroStaticXSXLibrary.UnregisterXboxAchievementsCallback()
    }
    QueryExternalAchievement()
    {
        var e = this.rU0();
        t = this.GetThirdUserId();
        UE.KuroStaticXSXLibrary.GetXboxAchievementsAsync(e, BigInt(t), 1, !1, 0, 0, 0)
    }
    UnlockSdkTrophy(e)
    {
        var t;
        r = this.AchievementMap.get(e);
        r && 100 !== r.Progress && (r = this.rU0(); t = this.GetThirdUserId(), UE.KuroStaticXSXLibrary.UpdateXboxAchievementAsync(r, BigInt(t), e, 100))
    }
    UpdateRecentPlayer(e)
    {
        const t = this.rU0();
        var r;
        o = this.GetThirdUserId();
        i = UE.NewArray(UE.XboxRecentPlayerUpdate);
        for (const s of e) s !== o && ((r = new UE.XboxRecentPlayerUpdate).Xuid = BigInt(s), i.Add(r));
        if (0 !== i.Num())
        {
            const n = e =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "UpdateXboxMultiplayerActivityRecentPlayersAsync", ["bSuccess", e]), (0, puerts_1.releaseManualReleaseDelegate)(n), UE.KuroStaticXSXLibrary.FlushXboxMultiplayerActivityRecentPlayersAsync(t)
            };
            e = (0, puerts_1.toManualReleaseDelegate)(n), UE.KuroStaticXSXLibrary.UpdateXboxMultiplayerActivityRecentPlayersAsync(t, i, e)
        }
    }
    CheckIfSingleServerAfterSelect()
    {
        return !!Info_1.Info.IsBuildShipping
    }
    async GetOnlyRegionInfo(r)
    {
        return new Promise(o =>
        {
            var e;
            t = PublicUtil_1.PublicUtil.GetXboxRegionUrl();
            Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "GetOnlyRegionInfo", ["url", t]), t ? ((e = new KuroSdkDefine_1.XboxGetRegionData).LoginType = r.LoginCode; e.UserId = r.Uid; e.UserName = r.UserName; e.Token = r.Token, Http_1.Http.Post(t, Json_1.Json.Stringify(e), new Map([["Content-Type", "application/json"]]), (e, t, r) =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "GetOnlyRegionInfo", ["data", r]), e && 200 === t && (e = Json_1.Json.Parse(r)) && 0 === e.Code && 0 === e.SdkLoginCode ? (ModelManager_1.ModelManager.LoginServerModel.SetOnlyRegion(e.Region), o(e.Region)) : o(KuroSdkDefine_1.EMPTY_REGION)
            })) : o(KuroSdkDefine_1.EMPTY_REGION)
        })
    }
    async SaveSingleServerRegion(r, i, s, n, u)
    {
        return new Promise(o =>
        {
            var e;
            t = PublicUtil_1.PublicUtil.SetXboxRegionUrl();
            Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "SaveSingleServerRegion", ["url", t]), t ? ((e = new KuroSdkDefine_1.XboxSetRegionData).LoginType = r; e.Region = i; e.UserId = s; e.UserName = n; e.Token = u, Http_1.Http.Post(t, Json_1.Json.Stringify(e), new Map([["Content-Type", "application/json"]]), (e, t, r) =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 28, "SaveSingleServerRegion", ["data", r]), e && 200 === t && (e = Json_1.Json.Parse(r)) && 0 === e.Code && 0 === e.SdkLoginCode ? (ModelManager_1.ModelManager.LoginServerModel.SetOnlyRegion(i), o(!0)) : o(!1)
            })) : o(!1)
        })
    }
    CheckPermission(t, r, o)
    {
        if ("" === t) o(!0);
        else
        {
            let e = this.rk0.get(t);
            if (e)
            {
                for (const s of e)
                    if (s.Permission === r) return void o(s.Result)
            }
            else e = new Array;
            var i = new XboxPermissionCheckResultSt;
            i = (i.Permission = r; i.Result = !1, e.push(i); this.ik0.set(t + r.toString(), o); this.nk0(r));
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "CheckXboxPermission", ["xuid", t], ["permission", i]), UE.KuroStaticXSXLibrary.CheckXboxPermissionAsync(this.rU0(), BigInt(t), i; this.JB0)
        }
    }
    nk0(e)
    {
        return 0 === e ? 0 : 1 === e ? 1 : 2 === e ? 2 : 0
    }
    tk0(e)
    {
        return 0 === e ? 0 : 1 === e ? 1 : 2 === e ? 2 : 0
    }
    ok0()
    {
        this.sk0(e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "InitXboxToken", ["token", e]);
            this.ZB0 = e
        })
    }
    sk0(t)
    {
        var e;
        r = this.rU0();
        const o = e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "QueryXboxToken", ["result", e]), (0, puerts_1.releaseManualReleaseDelegate)(o), e.bSuccess ? t(e.Token) : this.sk0(t)
        };
        e = (0, puerts_1.toManualReleaseDelegate)(o), UE.KuroStaticXSXLibrary.GetXboxTokenAndSignatureAsync(r, "https://sdk-prod-cdn-aws.kurogame-service.com", e)
    }
    GetExternalToken()
    {
        return this.ZB0
    }
    async GetExternalCollectionId()
    {
        return new Promise(t =>
        {
            const r = e =>
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 28, "GetExternalCollectionId", ["Result", e]), (0, puerts_1.releaseManualReleaseDelegate)(r);
                e = Json_1.Json.Parse(e);
                t(e?.result?.collectionsId ?? "")
            };
            var e = (0, puerts_1.toManualReleaseDelegate)(r);
            o = new XSXGetCollectionsIdParamSt;
            o = Json_1.Json.Stringify(o);
            ue_1.KuroSDKManager.CallPluginAsync(o, e) || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("KuroSdk", 28, "GetExternalCollectionId CallPluginAsync failed"), (0, puerts_1.releaseManualReleaseDelegate)(r), t(""))
        })
    }
}
exports.PlatformXSXGlobal = PlatformXSXGlobal;
//# sourceMappingURL=PlatformXSXGlobal.js.map
