"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlatformXSXGlobal = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    ue_1 = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Json_1 = require("../../../Core/Common/Json"),
    LanguageSystem_1 = require("../../../Core/Common/LanguageSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    Http_1 = require("../../../Core/Http/Http"),
    LauncherStorageLib_1 = require("../../../Launcher/Util/LauncherStorageLib"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../Common/PublicUtil"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    KuroSdkData_1 = require("../KuroSdkData"),
    KuroSdkDefine_1 = require("../KuroSdkDefine"),
    PlatformSdkBase_1 = require("./PlatformSdkBase"),
    WEBVIEWCD = 5e3;
class XSXSdkRedPointSt extends Json_1.JsonObjBase {
    constructor() {
        super(...arguments), this.data = "", this.error = 0, this.type = ""
    }
}
class XSXSdkRedPointContentSt extends Json_1.JsonObjBase {
    constructor() {
        super(...arguments), this.showRed = !1
    }
}
class XSXSdkCustomerServiceSt extends Json_1.JsonObjBase {
    constructor() {
        super(...arguments), this.data = "", this.error = 0, this.type = ""
    }
}
class XSXSdkCustomerServiceContentSt extends Json_1.JsonObjBase {
    constructor() {
        super(...arguments), this.cuid = 0, this.isreddot = 0
    }
}
class XSXSdkQueryProductSt extends Json_1.JsonObjBase {
    constructor() {
        super(...arguments), this.data = void 0, this.error = 0, this.type = ""
    }
}
class XSXSdkProductContentSt {
    constructor() {
        this.channelGoodsId = "", this.currency = "", this.currencyCode = "", this.goodsId = "", this.name = "",
            this.price = 0
    }
}
class XSXPaymentSt extends Json_1.JsonObjBase {
    constructor() {
        super(...arguments), this.data = "", this.error = 0, this.type = ""
    }
}
class XSXGetCollectionsIdParamSt extends Json_1.JsonObjBase {
    constructor() {
        super(...arguments), this.func = "GetXboxCollectionsId", this.params = {}
    }
}
class XSXGetCollectionsIdResultSt {
    constructor() {
        this.collectionsId = ""
    }
}
class XSXGetCollectionsIdSt extends Json_1.JsonObjBase {
    constructor() {
        super(...arguments), this.result = void 0, this.msg = "", this.code = 0
    }
}
class XboxPendingJoinSessionInfo {
    constructor() {
        this.userId = "", this.playerSession = ""
    }
}
class XboxPermissionCheckResultSt {
    constructor() {
        this.Permission = 0, this.Result = !1
    }
}
class PlatformXSXGlobal extends PlatformSdkBase_1.PlatformSdkBase {
    constructor() {
        super(...arguments), this.pA0 = 0n, this.vA0 = void 0, this.CB0 = void 0, this.yA0 = void 0, this.pB0 =
            "", this.OnAnnounceInitCallBack = e => {}, this.AnnounceRedPointCallBack = e => {
                e = Json_1.Json.Parse(e), e = Json_1.Json.Parse(e.data);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 81, "公告红点", ["data", e]),
                    ControllerHolder_1.ControllerHolder.KuroSdkController.SetPostWebViewRedPointState(e
                    .showRed), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .SdkPostWebViewRedPointRefresh)
            }, this.OnLoginCallBack = e => {
                this.QueryExternalAchievement()
            }, this.CustomerServiceResultCallBack = e => {
                var t = Json_1.Json.Parse(e),
                    r = Json_1.Json.Parse(t.data);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 81, "当前客服红点数量", ["result", e]), t && (Log_1
                    .Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 81, "当前客服红点数量", ["num", r.isreddot]),
                    this.CurrentCustomerShowState = 0 < r.isreddot), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.SdkCustomerRedPointRefresh)
            }, this.SA0 = void 0, this.MA0 = void 0, this.EA0 = e => {
                var t;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "XboxGameInviteCallback", ["inviteInfo",
                    e
                ]), e.bHasInvite && (t = e.InvitedXuid.toString(), e = e.ConnectionString, this.SA0 ? this
                    .SA0(t, e) : (this.MA0 = new XboxPendingJoinSessionInfo, this.MA0.userId = t, this.MA0
                        .playerSession = e))
            }, this.IA0 = (e, t) => {
                if (e) {
                    var r = t.Num();
                    for (let e = 0; e < r; e++) {
                        var o = t.Get(e),
                            i = new KuroSdkData_1.AchievementContentData;
                        i.AchievementId = o.Id, i.Progress = 1 === o.ProgressState ? 100 : 0, this
                            .AchievementMap.set(o.Id, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk",
                                27, "Achievement", ["Id", o.Id], ["Progress", o.ProgressState])
                    }
                }
            }, this.vB0 = e => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "CheckXboxPermission", ["result", e]);
                var t = this.yB0(e.Permission),
                    r = e.TargetXuid.toString() + t.toString(),
                    o = this.SB0.get(r),
                    o = (o && (o(e.bIsAllowed), this.SB0.delete(r)), this.MB0.get(e.TargetXuid.toString()));
                if (o)
                    for (const i of o)
                        if (i.Permission === t) {
                            i.Result = e.bIsAllowed;
                            break
                        }
            }, this.MB0 = new Map, this.SB0 = new Map
    }
    OnInit() {
        this.CurrentDid = ue_1.KuroSDKManager.GetBasicInfo()
            .DeviceId, cpp_1.FCrashSightProxy.SetCustomData("SdkDeviceId", this.CurrentDid), cpp_1
            .FCrashSightProxy.SetCustomData("SdkChannelId", this.GetChannelId())
    }
    BindSpecialEvent() {
        ue_1.KuroSDKManager.Get()
            .AnnounceInitDelegate.Clear(), ue_1.KuroSDKManager.Get()
            .AnnounceInitDelegate.Add(this.OnAnnounceInitCallBack), ue_1.KuroSDKManager.Get()
            .AnnounceRedPointDelegate.Clear(), ue_1.KuroSDKManager.Get()
            .AnnounceRedPointDelegate.Add(this.AnnounceRedPointCallBack), ue_1.KuroSDKManager.Get()
            .CustomerServiceResultDelegate.Clear(), ue_1.KuroSDKManager.Get()
            .CustomerServiceResultDelegate.Add(this.CustomerServiceResultCallBack), ue_1.KuroSDKManager.Get()
            .OnLoginDelegate.Clear(), ue_1.KuroSDKManager.Get()
            .OnLoginDelegate.Add(this.OnLoginCallBack), this.yA0 = (0, puerts_1.toManualReleaseDelegate)(this
                .EA0);
        var e = UE.KuroStaticXSXLibrary.RegisterForXboxGameInviteEventWithCallback(this.yA0);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "RegisterForXboxGameInviteEventWithCallback", [
                "result", e
            ]), this.vA0 = (0, puerts_1.toManualReleaseDelegate)(this.IA0), UE.KuroStaticXSXLibrary
            .RegisterXboxAchievementsCallback(this.vA0), this.CB0 = (0, puerts_1.toManualReleaseDelegate)(this
                .vB0), this.EB0(), this.QueryExternalAchievement()
    }
    OpenWebView(e, t, r, o, i, n) {
        let s = !1;
        o && (s = !0);
        var u = new KuroSdkData_1.OpenWebViewParamWindows,
            u = (u.title = e, u.url = t, u.transparent = o, u.titlebar = s, u.innerbrowser = !0, u
                .webAccelerated = i, u.identifier = n, Json_1.Json.Stringify(u));
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "OpenWebView", ["sdkJson", u ?? ""]), ue_1
            .KuroSDKManager.OpenWebView(e, t, r, o, i, n, u)
    }
    GetSdkOpenUrlWndInfo(e, t) {
        var r = new KuroSdkData_1.OpenSdkUrlWndParamWindows,
            e = (r.title = e, r.url = t, Json_1.Json.Stringify(r));
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "SdkJson", ["sdkJson", e ?? ""]), e
    }
    SdkExit() {
        cpp_1.KuroApplication.ExitWithReason(!1, "SdkExit")
    }
    InitializePostWebView() {
        var e = this.GetCurrentSelectServerId(),
            t = new KuroSdkData_1.InitializePostWebViewParam,
            e = (t.language = LanguageSystem_1.LanguageSystem.PackageLanguage, t.cdn = [
                `${PublicUtil_1.PublicUtil.GetNoticeBaseUrl()}/gamenotice/${PublicUtil_1.PublicUtil.GetGameId()}/`
            ], t.serverId = e, Json_1.Json.Stringify(t));
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "初始化公告", ["json", e]), ue_1.KuroSDKManager
            .KuroSDKEvent(10, e)
    }
    SdkPay(e) {
        var t;
        ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() && (t = KuroSdkData_1
            .KuroSdkControllerTool.GetSdkPayRoleInfo(), t = this.qSe(e, t), Log_1.Log.CheckDebug() && Log_1
            .Log.Debug("KuroSdk", 81, "XSXPayment", ["json", t], ["paymentInfo", e]), ue_1.KuroSDKManager
            .KuroSDKEvent(8, t))
    }
    qSe(e, t) {
        var r = new KuroSdkData_1.PayInfoXSXGlobal,
            e = (r.goodsId = e.product_id.toString(), Json_1.Json.Stringify(r));
        return e
    }
    OpenCustomerService(e) {
        var t = ModelManager_1.ModelManager.LoginModel,
            r = new KuroSdkData_1.OpenCustomerServiceParamWindows,
            t = (r.islogin = t.IsSdkLoggedIn(), r.from = e, r.roleId = this.GetCustomServerRoleId(), r
                .extendsInfo = this.GetCustomServerExtendsInfo(), Json_1.Json.Stringify(r));
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "WindowsCustomerService", ["json", t]), ue_1
            .KuroSDKManager.OpenCustomerService(t)
    }
    SdkCreateRole() {
        var e;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "上报创建新角色"), ControllerHolder_1.ControllerHolder
            .KuroSdkController.CanUseSdk() && (e = this.tye(), ue_1.KuroSDKManager.KuroSDKEvent(3, e))
    }
    SdkSelectRole() {
        var e;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "上报选择角色"), ControllerHolder_1.ControllerHolder
            .KuroSdkController.CanUseSdk() && (e = this.ZSe(), ue_1.KuroSDKManager.KuroSDKEvent(2, e))
    }
    SdkLevelUpRole() {
        var e;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "上报角色升级"), ControllerHolder_1.ControllerHolder
            .KuroSdkController.CanUseSdk() && (e = this.ZSe(), ue_1.KuroSDKManager.KuroSDKEvent(4, e))
    }
    tye() {
        var e = ModelManager_1.ModelManager.LoginModel,
            t = new KuroSdkData_1.RoleInfoWindows,
            e = (t.roleId = this.GetRoleId(), t.roleName = e.GetPlayerName() ? e.GetPlayerName() : "", t
                .serverId = e.GetServerId() ? e.GetServerId() : "", t.serverName = e.GetServerName() ? e
                .GetServerName() : "", t.roleLevel = "1", t.vipLevel = "0", t.partyName = " ", t
                .roleCreateTime = e.GetCreatePlayerTime() ? e.GetCreatePlayerTime() : "", t.setBalanceLevelOne =
                "0", t.setBalanceLevelTwo = "0", t.setSumPay = "0", Json_1.Json.Stringify(t) ?? "");
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "SdkGetRoleInfo", ["data", e]), e
    }
    ZSe() {
        var e = ModelManager_1.ModelManager.FunctionModel,
            t = ModelManager_1.ModelManager.LoginModel,
            r = new KuroSdkData_1.RoleInfoWindows,
            t = (r.roleId = this.GetRoleId(), r.roleName = e.GetPlayerName() ? e.GetPlayerName() : "", r
                .serverId = t.GetServerId() ? t.GetServerId() : "", r.serverName = t.GetServerName() ? t
                .GetServerName() : "", r.roleLevel = e.GetPlayerLevel() ? e.GetPlayerLevel()
                .toString() : "1", r.vipLevel = "0", r.partyName = " ", r.roleCreateTime = "", r
                .setBalanceLevelOne = e.GetPlayerCashCoin(), r.setBalanceLevelTwo = "0", r.setSumPay = "0",
                Json_1.Json.Stringify(r) ?? "");
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "SdkGetRoleInfo", ["data", t]), t
    }
    OpenUserCenter() {
        ue_1.KuroSDKManager.BindAccount()
    }
    QueryProduct(t, e) {
        let r = "";
        var o = t.length;
        for (let e = 0; e < o; e++) r += t[e], e !== o - 1 && (r += ",");
        var i = new KuroSdkData_1.QueryProductInfoParamWindows,
            e = (i.goodsIds = r, i.payChannel = e, Json_1.Json.Stringify(i) ?? "");
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "QueryProduct", ["data", e]), ue_1
            .KuroSDKManager.QueryProductInfo(e)
    }
    OnQueryProduct(e) {
        e = Json_1.Json.Parse(e);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "windowsQueryProduct!.data", ["data", e.data]);
        const r = new Array;
        return e?.data?.forEach(e => {
            var t = new PlatformSdkBase_1.QueryProductSt;
            t.ChannelGoodId = e.channelGoodsId, t.Currency = e.currency, t.CurrencyCode = e
                .currencyCode, t.GoodId = e.goodsId, t.Name = e.name, t.Price = e.price, r.push(t)
        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "OnQueryProduct", ["data", e]), r
    }
    SetFont() {
        var e = new KuroSdkData_1.SetFontParamWindows,
            t = ModelManager_1.ModelManager.KuroSdkModel.GetCurrentFontName(),
            t = (e.name = t, ModelManager_1.ModelManager.KuroSdkModel.GetDeviceFontAsset()),
            t = (e.path = UE.BlueprintPathsLibrary.RootDir() +
                "Client/Binaries/Win64/ThirdParty/KrPcSdk_Global/" + t, Json_1.Json.Stringify(e) ?? "");
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "SetFont", ["data", t]), ue_1.KuroSDKManager
            .SetFont(t)
    }
    GetChannelId() {
        return ue_1.KuroSDKManager.GetSdkParams("channel_id")
    }
    GetChannelName() {
        return ue_1.KuroSDKManager.GetSdkParams("channel_name")
    }
    GetGameId() {
        return ue_1.KuroSDKManager.GetSdkParams("project_id")
    }
    GetDid() {
        return ue_1.KuroSDKManager.GetSdkParams("did")
    }
    GetAccessToken() {
        return ue_1.KuroSDKManager.GetSdkParams("token")
    }
    SdkOpenUrlWnd(e, t, r, o, i = !0) {
        if (0 !== this.LastOpenTime && Time_1.Time.Now - this.LastOpenTime <= WEBVIEWCD)
        return void ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                "InDisplayCd");
        this.LastOpenTime = Time_1.Time.Now, this.OpenWebView(e, t, r, o, i, "")
    }
    GetProtocolState() {
        return !0
    }
    OnPaymentCallBack(e, t, r) {
        let o = !1;
        0 === Json_1.Json.Parse(t)
            ?.error && (o = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("KuroSdk", 27,
                "OnPaymentCallBack Windows Success"), r(o, t)
    }
    TA0() {
        var e;
        return 0n !== this.pA0 ? this.pA0 : (e = (0, puerts_1.$ref)(0n), UE.KuroStaticXSXLibrary
            .GetXboxDefaultUserHandle(e), e = (0, puerts_1.$unref)(e), this.pA0 = e)
    }
    GetThirdUserId() {
        var e = this.TA0();
        return UE.KuroStaticXSXLibrary.GetXboxUserId(e)
            .UserId.toString()
    }
    GetOnlineId() {
        var e = this.TA0();
        return UE.KuroStaticXSXLibrary.GetXboxGamertagForDisplay(e, 3)
            .Gamertag
    }
    OpenProfileCard(e) {
        var t = this.TA0();
        UE.KuroStaticXSXLibrary.ShowXboxPlayerProfileCard(t, BigInt(e))
    }
    async GetSdkBlockingUser() {
        var e = this.TA0(),
            t = UE.KuroStaticXSXLibrary.GetXboxAvoidList(e),
            r = new Map,
            o = t.Xuids.Num();
        for (let e = 0; e < o; e++) {
            var i = t.Xuids.Get(e);
            r.set(i.toString(), !0)
        }
        return Promise.resolve(r)
    }
    NeedCheckPlayOnly() {
        return !0
    }
    GetSdkFriendOnlyState() {
        var e = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey
            .PlayStationFriendOnly);
        return e || !1
    }
    SaveSdkFriendOnlyState(e) {
        LauncherStorageLib_1.LauncherStorageLib.SetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey
            .PlayStationFriendOnly, e)
    }
    SupportSwitchFriendShowType() {
        return !0
    }
    NeedShowThirdPartyId() {
        return !0
    }
    CreatePlayerSession(e) {
        return e
    }
    GetSessionId(e) {
        return e
    }
    SetMultiPlayerActivity(e, t, r, o) {
        let i = "",
            n = "";
        1 !== o && (i = r, n = "WutheringWaves" + r);
        var s, u = this.GetThirdUserId();
        const a = e => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "CreateXboxMultiplayerActivityAsync", [
                "bSuccess", e
            ]), (0, puerts_1.releaseManualReleaseDelegate)(a)
        };
        s = (0, puerts_1.toManualReleaseDelegate)(a), UE.KuroStaticXSXLibrary.SetXboxMultiplayerActivityAsync(
            this.TA0(), BigInt(u), i, t, e, n, o, !1, s), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk",
            27, "SetMultiPlayerActivity", ["currentPlayerCount", e], ["maxPlayerCount", t], [
                "playerSession", r
            ], ["restriction", o])
    }
    GetMultiPlayerActivityInfo() {
        var e = this.TA0(),
            t = this.GetThirdUserId(),
            r = (0, puerts_1.$ref)(""),
            o = (0, puerts_1.$ref)(0),
            i = (0, puerts_1.$ref)(0),
            n = (0, puerts_1.$ref)(""),
            e = UE.KuroStaticXSXLibrary.GetXboxMultiplayerActivity(e, BigInt(t), r, o, i, n),
            t = (0, puerts_1.$unref)(r),
            r = (0, puerts_1.$unref)(o),
            o = (0, puerts_1.$unref)(i),
            i = (0, puerts_1.$unref)(n);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "GetXboxMultiplayerActivityInfo", [
            "connectionString", t
        ]), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "GetXboxMultiplayerActivityInfo", [
            "maxPlayers", r
        ]), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "GetXboxMultiplayerActivityInfo", [
            "currentPlayers", o
        ]), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "GetXboxMultiplayerActivityInfo", [
            "groupId", i
        ]), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "GetXboxMultiplayerActivityInfo", [
            "result", e
        ])
    }
    LeaveMultiPlayerActivity() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "LeaveMultiPlayerActivity");
        var e;
        const t = e => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "LeaveMultiPlayerActivity", ["bSuccess",
                e
            ]), (0, puerts_1.releaseManualReleaseDelegate)(t)
        };
        e = (0, puerts_1.toManualReleaseDelegate)(t), UE.KuroStaticXSXLibrary
            .DeleteXboxMultiplayerActivityAsync(this.TA0(), e)
    }
    CheckPrivilege(e) {
        let t = !1,
            r = 13;
        return 1 === e ? (t = !0, r = 13) : 2 === e ? (t = !0, r = 12) : 3 === e ? (t = !0, r = 11) : 4 === e &&
            (t = !0, r = 0), !t || (e = UE.KuroStaticXSXLibrary.CheckXboxPrivilege(this.TA0(), r, 0), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "CheckXboxPrivilege", ["result", e]), e
                .bHasPrivilege)
    }
    ResolvePrivilege(e) {
        if (0 === e) return !0;
        let t = 13;
        return 1 === e ? t = 13 : 2 === e ? t = 12 : 3 === e ? t = 11 : 4 === e && (t = 0), UE
            .KuroStaticXSXLibrary.ResolveXboxPrivilegeWithUi(this.TA0(), t, 0)
    }
    JoinSessionBindFunction(e) {
        var t;
        this.SA0 = e, this.MA0 && ({
            userId: e,
            playerSession: t
        } = this.MA0, this.MA0 = void 0, this.SA0(e, t))
    }
    SupportSwitchFriendSearchByThirdPartyId() {
        return !0
    }
    OnClear() {
        this.yA0 && ((0, puerts_1.releaseManualReleaseDelegate)(this.EA0), this.yA0 = void 0), UE
            .KuroStaticXSXLibrary.UnregisterFromXboxGameInviteEvent(), this.vA0 && ((0, puerts_1
                .releaseManualReleaseDelegate)(this.IA0), this.vA0 = void 0), this.CB0 && ((0, puerts_1
                .releaseManualReleaseDelegate)(this.vB0), this.CB0 = void 0), UE.KuroStaticXSXLibrary
            .UnregisterXboxAchievementsCallback()
    }
    QueryExternalAchievement() {
        var e = this.TA0(),
            t = this.GetThirdUserId();
        UE.KuroStaticXSXLibrary.GetXboxAchievementsAsync(e, BigInt(t), 1, !1, 0, 0, 0)
    }
    UnlockSdkTrophy(e) {
        var t, r = this.AchievementMap.get(e);
        r && 100 !== r.Progress && (r = this.TA0(), t = this.GetThirdUserId(), UE.KuroStaticXSXLibrary
            .UpdateXboxAchievementAsync(r, BigInt(t), e, 100))
    }
    UpdateRecentPlayer(e) {
        const t = this.TA0();
        var r, o = this.GetThirdUserId(),
            i = UE.NewArray(UE.XboxRecentPlayerUpdate);
        for (const n of e) n !== o && ((r = new UE.XboxRecentPlayerUpdate)
            .Xuid = BigInt(n), i.Add(r));
        if (0 !== i.Num()) {
            const s = e => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27,
                        "UpdateXboxMultiplayerActivityRecentPlayersAsync", ["bSuccess", e]), (0, puerts_1
                        .releaseManualReleaseDelegate)(s), UE.KuroStaticXSXLibrary
                    .FlushXboxMultiplayerActivityRecentPlayersAsync(t)
            };
            e = (0, puerts_1.toManualReleaseDelegate)(s), UE.KuroStaticXSXLibrary
                .UpdateXboxMultiplayerActivityRecentPlayersAsync(t, i, e)
        }
    }
    CheckIfSingleServerAfterSelect() {
        return !!Info_1.Info.IsBuildShipping
    }
    async GetOnlyRegionInfo(r) {
        return new Promise(o => {
            var e, t = PublicUtil_1.PublicUtil.GetXboxRegionUrl();
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "GetOnlyRegionInfo", ["url", t]),
                t ? ((e = new KuroSdkDefine_1.XboxGetRegionData)
                    .LoginType = r.LoginCode, e.UserId = r.Uid, e.UserName = r.UserName, e.Token = r
                    .Token, Http_1.Http.Post(t, Json_1.Json.Stringify(e), new Map([
                        ["Content-Type", "application/json"]
                    ]), (e, t, r) => {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "GetOnlyRegionInfo",
                                ["data", r]), e && 200 === t && (e = Json_1.Json.Parse(r)) && 0 ===
                            e.Code && 0 === e.SdkLoginCode ? o(e.Region) : o(KuroSdkDefine_1
                                .EMPTY_REGION)
                    })) : o(KuroSdkDefine_1.EMPTY_REGION)
        })
    }
    async SaveSingleServerRegion(r, i, n, s, u) {
        return new Promise(o => {
            var e, t = PublicUtil_1.PublicUtil.SetXboxRegionUrl();
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "SaveSingleServerRegion", ["url",
                t]), t ? ((e = new KuroSdkDefine_1.XboxSetRegionData)
                .LoginType = r, e.Region = i, e.UserId = n, e.UserName = s, e.Token = u, Http_1.Http
                .Post(t, Json_1.Json.Stringify(e), new Map([
                    ["Content-Type", "application/json"]
                ]), (e, t, r) => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27,
                        "SaveSingleServerRegion", ["data", r]), e && 200 === t && (e =
                        Json_1.Json.Parse(r)) && 0 === e.Code && 0 === e.SdkLoginCode ? o(!
                        0) : o(!1)
                })) : o(!1)
        })
    }
    CheckPermission(t, r, o) {
        if ("" === t) o(!0);
        else {
            let e = this.MB0.get(t);
            if (e) {
                for (const n of e)
                    if (n.Permission === r) return void o(n.Result)
            } else e = new Array;
            var i = new XboxPermissionCheckResultSt,
                i = (i.Permission = r, i.Result = !1, e.push(i), this.SB0.set(t + r.toString(), o), this.IB0(
                r));
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "CheckXboxPermission", ["xuid", t], [
                "permission", i
            ]), UE.KuroStaticXSXLibrary.CheckXboxPermissionAsync(this.TA0(), BigInt(t), i, this.CB0)
        }
    }
    IB0(e) {
        return 0 === e ? 0 : 1 === e ? 1 : 2 === e ? 2 : 0
    }
    yB0(e) {
        return 0 === e ? 0 : 1 === e ? 1 : 2 === e ? 2 : 0
    }
    EB0() {
        this.TB0(e => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "InitXboxToken", ["token", e]),
                this.pB0 = e
        })
    }
    TB0(t) {
        var e, r = this.TA0();
        const o = e => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "QueryXboxToken", ["result", e]), (0,
                puerts_1.releaseManualReleaseDelegate)(o), e.bSuccess ? t(e.Token) : this.TB0(t)
        };
        e = (0, puerts_1.toManualReleaseDelegate)(o), UE.KuroStaticXSXLibrary.GetXboxTokenAndSignatureAsync(r,
            "https://sdk-prod-cdn-aws.kurogame-service.com", e)
    }
    GetExternalToken() {
        return this.pB0
    }
    async GetExternalCollectionId() {
        return new Promise(t => {
            const r = e => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "GetExternalCollectionId",
                    ["Result", e]), (0, puerts_1.releaseManualReleaseDelegate)(r);
                e = Json_1.Json.Parse(e);
                t(e?.result?.collectionsId ?? "")
            };
            var e = (0, puerts_1.toManualReleaseDelegate)(r),
                o = new XSXGetCollectionsIdParamSt,
                o = Json_1.Json.Stringify(o);
            ue_1.KuroSDKManager.CallPluginAsync(o, e) || (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                "KuroSdk", 27, "GetExternalCollectionId CallPluginAsync failed"), (0, puerts_1
                .releaseManualReleaseDelegate)(r), t(""))
        })
    }
}
exports.PlatformXSXGlobal = PlatformXSXGlobal;
//# sourceMappingURL=PlatformXSXGlobal.js.map
