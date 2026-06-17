"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KuroSdkController = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    Application_1 = require("../../Core/Application/Application"),
    CustomPromise_1 = require("../../Core/Common/CustomPromise"),
    Info_1 = require("../../Core/Common/Info"),
    Json_1 = require("../../Core/Common/Json"),
    LanguageSystem_1 = require("../../Core/Common/LanguageSystem"),
    Log_1 = require("../../Core/Common/Log"),
    Protocol_1 = require("../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../Core/Framework/ControllerBase"),
    Http_1 = require("../../Core/Http/Http"),
    Net_1 = require("../../Core/Net/Net"),
    TimerSystem_1 = require("../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../Core/Utils/StringUtils"),
    BaseConfigController_1 = require("../../Launcher/BaseConfig/BaseConfigController"),
    Platform_1 = require("../../Launcher/Platform/Platform"),
    PlatformSdkConfig_1 = require("../../Launcher/Platform/PlatformSdk/PlatformSdkConfig"),
    PlatformSdkManagerNew_1 = require("../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    PlatformSdkNew_1 = require("../../Launcher/Platform/PlatformSdk/PlatformSdkNew"),
    PlatformSdkReportData_1 = require("../../Launcher/Platform/PlatformSdk/PlatformSdkReportData"),
    EventCSharpBridge_1 = require("../Common/Event/EventCSharpBridge"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    LocalStorage_1 = require("../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../Common/LocalStorageDefine"),
    PublicUtil_1 = require("../Common/PublicUtil"),
    TimeUtil_1 = require("../Common/TimeUtil"),
    GlobalData_1 = require("../GlobalData"),
    CloudGameManager_1 = require("../Manager/CloudGameManager"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../Module/ConfirmBox/ConfirmBoxDefine"),
    LoginDefine_1 = require("../Module/Login/Data/LoginDefine"),
    LogReportDefine_1 = require("../Module/LogReport/LogReportDefine"),
    UiLayer_1 = require("../Ui/UiLayer"),
    KuroSdkData_1 = require("./KuroSdkData"),
    KuroSdkDefine_1 = require("./KuroSdkDefine"),
    PlatformCloudSdkAndroid_1 = require("./PlatformSdk/PlatformCloudSdkAndroid"),
    PlatformCloudSdkIos_1 = require("./PlatformSdk/PlatformCloudSdkIos"),
    PlatformCloudSdkWeb_1 = require("./PlatformSdk/PlatformCloudSdkWeb"),
    PlatformSdkAndroid_1 = require("./PlatformSdk/PlatformSdkAndroid"),
    PlatformSdkAndroidGlobal_1 = require("./PlatformSdk/PlatformSdkAndroidGlobal"),
    PlatformSdkIos_1 = require("./PlatformSdk/PlatformSdkIos"),
    PlatformSdkIosGlobal_1 = require("./PlatformSdk/PlatformSdkIosGlobal"),
    PlatformSdkMac_1 = require("./PlatformSdk/PlatformSdkMac"),
    PlatformSdkMacGlobal_1 = require("./PlatformSdk/PlatformSdkMacGlobal"),
    PlatformSdkOpenHarmony_1 = require("./PlatformSdk/PlatformSdkOpenHarmony"),
    PlatformSdkWindows_1 = require("./PlatformSdk/PlatformSdkWindows"),
    PlatformSdkWindowsGlobal_1 = require("./PlatformSdk/PlatformSdkWindowsGlobal"),
    PlatformXSXGlobal_1 = require("./PlatformSdk/PlatformXSXGlobal"),
    GACHATYPE = 1,
    PAYDELAY = 1e4,
    TIMERDELAY = 1e3,
    CHECKNOTCEREDDOTGAP = 12e4;
class KuroSdkController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return KuroSdkController.CanUseSdk() && (KuroSdkController._Se(), KuroSdkController.uSe(),
                KuroSdkController.cSe?.Init(), ControllerHolder_1.ControllerHolder.KuroSdkController
                .KuroSdkKickBindFunction(), ControllerHolder_1.ControllerHolder.KuroSdkController
                .KuroSdkLogoutBindFunction(ControllerHolder_1.ControllerHolder.LoginController.OnLogoutAccount),
                ControllerHolder_1.ControllerHolder.KuroSdkController.KuroSdkLoginBindFunction(e => {
                    this.Qvi(e)
                }), ControllerHolder_1.ControllerHolder.KuroSdkController.JoinSessionBindFunction(
                    ControllerHolder_1.ControllerHolder.OnlineController.OnThirdPartyJoinSessionEvent)), this
            .mSe(), this.oSe(), this.Gpi(), this.Sul(), this.zZh(), KuroSdkController.CXn = (0, puerts_1
                .toManualReleaseDelegate)(KuroSdkController.gXn), UE.KuroStaticAndroidLibrary
            .AddAndroidScreenChangeDelegate(KuroSdkController.CXn), KuroSdkController.a3d = (0, puerts_1
                .toManualReleaseDelegate)(KuroSdkController.h3d), UE.UITextInputComponent
            .SetShowKeyboardDelegate(KuroSdkController.a3d), this.JZh(), !0
    }
    static CloseWebView(e = "Default") {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn && PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .CloseWebView(), this.CanUseSdk() && KuroSdkController.cSe && KuroSdkController.cSe.CloseWebView(e)
    }
    static Sul() {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn && (this.sKe = TimerSystem_1.GameplayTimerSystem
            .Forever(this.b3a, TIMERDELAY), PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .SetTickInnerState(!1))
    }
    static yul() {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn && PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .SetTickInnerState(!0), this.sKe && TimerSystem_1.GameplayTimerSystem.Remove(this.sKe)
    }
    static q7e(e) {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn && PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .Tick(e)
    }
    static oSe() {
        this.sSe || Application_1.Application.AddApplicationHandler(1, this.A0l), this.sSe = !0
    }
    static OnClear() {
        return this.cSe?.OnClear(), this.dSe(), this.gAa(), this.Npi(), this.CancelCurrentWaitPayItemTimer(),
            KuroSdkController.CXn && ((0, puerts_1.releaseManualReleaseDelegate)(KuroSdkController.gXn),
                KuroSdkController.CXn = void 0), KuroSdkController.a3d && ((0, puerts_1
                .releaseManualReleaseDelegate)(KuroSdkController.h3d), KuroSdkController.a3d = void 0), this
            .yul(), this.ZZh(), UE.KuroStaticAndroidLibrary.ClearAndroidScreenChangeDelegate(), !0
    }
    static gAa() {
        this.sSe && Application_1.Application.RemoveApplicationHandler(1, this.A0l), this.sSe = !1
    }
    static mSe() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSetLoginServerId, this.CSe), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.LoginSuccess, this.gSe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnLoadingNetDataDone, this.xkt), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.SdkRefreshNoticeRedDot, this.b3l), Platform_1.Platform
        .IsPs5Platform() && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange, this
                .DSe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestFinishListNotify, this
                .Gro)), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshOnlineTeamList, this
                .RefreshMultiPlayerActivity), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .ChangeModeFinish, this.RefreshMultiPlayerActivity), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsRequestOpenSdkExternalUrl, this.kbm), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsRequestOpenSdkUrlWnd, this.qbm), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsRequestSdkBlockingUserData, this.Hig), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsRequestSdkTargetRelationData, this.jig), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CsRequestCommunicationRestricted, this.$ig), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.CsRequestCommunicationRestrictedSync, this.Wig), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CsRequestSdkPlayOnlyState, this.Qig), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CsRequestSdkFriendOnlyState, this.Kig), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CsRequestSaveSdkFriendOnlyState, this.Xig)
    }
    static dSe() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSetLoginServerId, this.CSe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.LoginSuccess, this.gSe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, this.xkt), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.SdkRefreshNoticeRedDot, this.b3l), Platform_1.Platform
        .IsPs5Platform() && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange, this
                .DSe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestFinishListNotify,
                this.Gro)), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshOnlineTeamList,
                this.RefreshMultiPlayerActivity), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .ChangeModeFinish, this.RefreshMultiPlayerActivity), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.CsRequestOpenSdkExternalUrl, this.kbm), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.CsRequestOpenSdkUrlWnd, this.qbm), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.CsRequestSdkBlockingUserData, this.Hig), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.CsRequestSdkTargetRelationData, this.jig), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CsRequestCommunicationRestricted, this.$ig),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsRequestCommunicationRestrictedSync, this
                .Wig), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsRequestSdkPlayOnlyState, this
                .Qig), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsRequestSdkFriendOnlyState,
                this.Kig), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .CsRequestSaveSdkFriendOnlyState, this.Xig)
    }
    static Gpi() {
        Net_1.Net.Register(15668, KuroSdkController._ja)
    }
    static Npi() {
        Net_1.Net.UnRegister(15668)
    }
    static RefreshOnlineHallActivity() {
        var e, r;
        Info_1.Info.IsXboxPlatform() && (e = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), e =
            ControllerHolder_1.ControllerHolder.OnlineController.GetPlayerIdByPlayerSessionId(e.toString()),
            r = ModelManager_1.ModelManager.KuroSdkModel.GetRoomRestriction(), this.SetMultiPlayerActivity(
                1, ModelManager_1.ModelManager.OnlineModel.TeamMaxSize, e, r))
    }
    static w3l() {
        var e = this.D3l();
        !this.B3l && e && (this.B3l = TimerSystem_1.GameplayTimerSystem.Forever(this.q3l, CHECKNOTCEREDDOTGAP),
            this.q3l(0))
    }
    static ZZh() {
        this.B3l && (TimerSystem_1.GameplayTimerSystem.Remove(this.B3l), this.B3l = void 0)
    }
    static uSe() {
        void 0 === KuroSdkController.cSe && (Platform_1.Platform.IsAndroidPlatform() && !this.GetIfGlobalSdk() ?
            KuroSdkController.cSe = new PlatformSdkAndroid_1.PlatformSdkAndroid : Platform_1.Platform
            .IsAndroidPlatform() && this.GetIfGlobalSdk() ? KuroSdkController.cSe =
            new PlatformSdkAndroidGlobal_1.PlatformSdkAndroidGlobal : Platform_1.Platform.IsIOSPlatform() &&
            this.GetIfGlobalSdk() ? KuroSdkController.cSe = new PlatformSdkIosGlobal_1
            .PlatformSdkIosGlobal : Platform_1.Platform.IsIOSPlatform() && !this.GetIfGlobalSdk() ?
            KuroSdkController.cSe = new PlatformSdkIos_1.PlatformSdkIos : Platform_1.Platform
            .IsWindowsPlatform() && !this.GetIfGlobalSdk() ? Platform_1.Platform.IsCloudGame() ?
            CloudGameManager_1.CloudGameManager.IsWebPlatform ? (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "CloudGame", 58, "云游戏Web SDK初始化"), KuroSdkController.cSe = new PlatformCloudSdkWeb_1
                .PlatformCloudSdkWeb) : "Android" === Platform_1.Platform.CloudGamePlatform ? (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("CloudGame", 58, "云游戏Android SDK初始化"), KuroSdkController
                .cSe = new PlatformCloudSdkAndroid_1.PlatformCloudSdkAndroid) : "IOS" === Platform_1
            .Platform.CloudGamePlatform || "Mac" === Platform_1.Platform.CloudGamePlatform ? (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("CloudGame", 58, "云游戏Ios SDK初始化"), KuroSdkController.cSe =
                new PlatformCloudSdkIos_1.PlatformCloudSdkIos) : KuroSdkController.cSe =
            new PlatformSdkWindows_1.PlatformSdkWindows : KuroSdkController.cSe = new PlatformSdkWindows_1
            .PlatformSdkWindows : Platform_1.Platform.IsWindowsPlatform() && this.GetIfGlobalSdk() ?
            KuroSdkController.cSe = new PlatformSdkWindowsGlobal_1.PlatformSdkWindowsGlobal : Platform_1
            .Platform.IsMacPlatform() && !this.GetIfGlobalSdk() ? KuroSdkController.cSe =
            new PlatformSdkMac_1.PlatformSdkMac : Platform_1.Platform.IsMacPlatform() && this
            .GetIfGlobalSdk() ? KuroSdkController.cSe = new PlatformSdkMacGlobal_1.PlatformSdkMacGlobal : (
                Platform_1.Platform.IsXSXPlatform() || Platform_1.Platform.IsWinGDKPlatform()) && this
            .GetIfGlobalSdk() ? KuroSdkController.cSe = new PlatformXSXGlobal_1.PlatformXSXGlobal :
            Platform_1.Platform.IsOpenHarmonyPlatform() ? KuroSdkController.cSe =
            new PlatformSdkOpenHarmony_1.PlatformSdkOpenHarmony : Log_1.Log.CheckError() && Log_1.Log.Error(
                "KuroSdk", 27, "未找到合适的PlatformSdk实例"))
    }
    static GetIfGlobalSdk() {
        return KuroSdkController.fSe || PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn &&
            PlatformSdkConfig_1.PlatformSdkConfig.IsGlobal
    }
    static GetChannelId() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .GetChannelId() : KuroSdkController.cSe?.GetChannelId() ?? ""
    }
    static GetDeviceDid() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .GetDeviceId() : KuroSdkController.cSe?.GetDeviceDid() ?? ""
    }
    static GetPackageId() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .GetPackageId() : KuroSdkController.cSe?.GetPackageId()
    }
    static CheckIfSdkLogin() {
        return !!KuroSdkController.CanUseSdk() && "0" !== this.GetCurrentLoginInfo()
            .Uid
    }
    static GetCurrentLoginInfo() {
        return UE.KuroSDKManager.GetCurrentLoginInfo()
    }
    static _Se() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "当前sdkarea!!!" + BaseConfigController_1
                .BaseConfigController.GetPublicValue("SdkArea")), KuroSdkController.fSe = PublicUtil_1
            .PublicUtil.GetIfGlobalSdk()
    }
    static GetAgreement() {
        return KuroSdkController.cSe?.GetAgreement()
    }
    static TestOpenWnd() {
        KuroSdkController.SdkOpenUrlWnd("用户协议", "https://wutheringwaves.kurogame.com/p/agreement_public.html")
    }
    static CanUseSdk() {
        return !PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn && UE.KuroStaticLibrary.IsModuleLoaded(
                "KuroSDK") && BaseConfigController_1.BaseConfigController.GetPublicValue("UseSDK") ===
            KuroSdkDefine_1.USESDK
    }
    static PostKuroSdkEvent(e) {
        if (KuroSdkController.cSe || PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn) switch (e) {
            case 0:
                KuroSdkController.cSe?.SdkLogin();
                break;
            case 1:
                KuroSdkController.cSe?.SdkKick();
                break;
            case 2:
                this.Lnl();
                break;
            case 3:
                this.Unl();
                break;
            case 4:
                this.Dnl();
                break;
            case 5:
                KuroSdkController.cSe?.SdkExit();
                break;
            case 6:
                KuroSdkController.cSe?.SdkLogout();
                break;
            case 7:
                this.Eul();
                break;
            case 8:
            case 9:
                break;
            case 10:
                this.k3l();
                break;
            case 11:
                this.G3l();
                break;
            case 13:
                this.OpenUserCenter();
                break;
            case 14:
                KuroSdkController.cSe?.ReadProductInfo();
                break;
            case 16:
                this.Iul();
                break;
            case 12:
                KuroSdkController.cSe?.KuroOpenPrivacyClauseWnd();
                break;
            case 15:
                KuroSdkController.cSe?.ShowAgreement()
        } else 5 === e && this.vSe()
    }
    static Iul() {
        var e;
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? (e = LanguageSystem_1.LanguageSystem
            .PackageLanguage, PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .NotifyCurrentLanguage(e)) : KuroSdkController.cSe?.NotifyLanguage()
    }
    static Eul() {
        KuroSdkController.cSe?.SdkOpenLoginWnd()
    }
    static OpenUserCenter() {
        var e;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "OpenUserCenter"), PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.IsSdkOn ? (e = ModelManager_1.ModelManager.LoginModel.GetSdkLoginConfig()
                ?.Uid) ? PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .OpenUserCenter(e, () => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SdkRefreshAccessToken)
            }) : (Log_1.Log.CheckError() && Log_1.Log.Error("KuroSdk", 27, "OpenUserCenter", ["userId", e]),
                PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                .OpenUserCenter("test", () => {
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SdkRefreshAccessToken)
                })) : KuroSdkController.cSe?.OpenUserCenter()
    }
    static vSe() {
        GlobalData_1.GlobalData.IsPlayInEditor ? UE.KismetSystemLibrary.QuitGame(GlobalData_1.GlobalData.World,
            void 0, 0, !1) : KuroSdkController.CanUseSdk() || cpp_1.KuroApplication.ExitWithReason(!1,
            "SDK")
    }
    static SdkPay(...r) {
        if (KuroSdkController.CanUseSdk()) {
            let e = void 0;
            e = 1 < r.length ? (l = r[0], t = r[1], o = r[2], a = r[3], n = r[4], KuroSdkData_1
                    .KuroSdkControllerTool.GetSdkPayProduct(l, t, o, a, n)) : r[0], Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("KuroSdk", 27, "SdkPay", ["SdkPay", e]);
            var t, o, a, n, l = new LogReportDefine_1.StartSdkPayEvent;
            l.s_sdk_pay_order = e.cpOrderId, l.s_sdk_callback_url = e.callbackUrl ?? "", ControllerHolder_1
                .ControllerHolder.LogReportController.LogReport(l), ModelManager_1.ModelManager.KuroSdkModel
                .CurrentPayingOrderId = e.cpOrderId, this.cSe?.SdkPay(e), ModelManager_1.ModelManager
                .KuroSdkModel.CurrentPayItemName = e.goodsName, this.KuroSdkPaymentBindFunction(this
                    .OnSdkPayEnd)
        }
    }
    static OpenNotice(e = 0) {
        this.G3l(e)
    }
    static OpenFeedback() {
        KuroSdkController.cSe?.OpenFeedback()
    }
    static SdkOpenUrlWnd(e, r, t = !0, o = !0, a = !0) {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .OpenWebView(r) : KuroSdkController.cSe?.SdkOpenUrlWnd(e, r, t, o, a)
    }
    static OpenExternalUrl(e) {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .OpenExternalUrl(e)
    }
    static async QueryProductByProductId(e) {
        return !!KuroSdkController.cSe && (ModelManager_1.ModelManager.KuroSdkModel.QueryPromise &&
            await ModelManager_1.ModelManager.KuroSdkModel.QueryPromise.Promise, this.vhh(), ModelManager_1
            .ModelManager.KuroSdkModel.QueryPromise = new CustomPromise_1.CustomPromise, KuroSdkController
            .cSe.QueryProduct(e, this.ESe()), ModelManager_1.ModelManager.KuroSdkModel.QueryPromise.Promise)
    }
    static ShareByteData(e, r) {
        KuroSdkController.cSe?.ShareByteData(e, r)
    }
    static Share(e, r) {
        KuroSdkController.cSe?.Share(e, r)
    }
    static ShareTexture(e, r) {
        KuroSdkController.cSe?.ShareTexture(e, r)
    }
    static ESe() {
        return ""
    }
    static OpenWebView(e, r, t, o, a = !0, n = "Default") {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .OpenWebView(r) : KuroSdkController.cSe?.OpenWebView(e, r, t, o, a, n)
    }
    static KuroSdkLoginBindFunction(e) {
        KuroSdkController.cSe?.KuroSdkLoginBindFunction(e)
    }
    static KuroSdkKickBindFunction() {
        KuroSdkController.cSe?.KuroSdkKickBindFunction()
    }
    static KuroSdkLogoutBindFunction(e) {
        KuroSdkController.cSe?.KuroSdkLogoutBindFunction(e)
    }
    static KuroSdkPaymentBindFunction(e) {
        KuroSdkController.cSe?.KuroSdkPaymentBindFunction(e)
    }
    static JoinSessionBindFunction(e) {
        KuroSdkController.cSe?.JoinSessionBindFunction(e)
    }
    static SetPostWebViewRedPointState(e) {
        this.SSe = e
    }
    static GetPostWebViewRedPointState() {
        return this.D3l() ? ModelManager_1.ModelManager.KuroSdkModel.NoticeRedDotState : KuroSdkController.SSe
    }
    static NeedShowCustomerService() {
        return ControllerHolder_1.ControllerHolder.ChannelController.CheckCustomerServiceOpen()
    }
    static GetCustomerServiceRedPointState() {
        return !!this.cSe && this.cSe.GetCustomerServiceShowState()
    }
    static OpenCustomerService(e) {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .OpenCustomerService() : (this.cSe?.ResetCustomServerRedDot(), this.cSe?.OpenCustomerService(e))
    }
    static GetIfCanQRCodeLogin() {
        return !!KuroSdkController.CanUseSdk() && (KuroSdkController.cSe?.GetIsQRCodeLogin() ?? !1)
    }
    static DoQRCodeLogin() {
        KuroSdkController.CanUseSdk() && KuroSdkController.cSe?.QRCodeLogin()
    }
    static CheckPhotoPermission() {
        return !KuroSdkController.CanUseSdk() || !KuroSdkController.cSe || KuroSdkController.cSe
            ?.CheckPhotoPermission()
    }
    static RequestPhotoPermission(e) {
        KuroSdkController.CanUseSdk() && KuroSdkController.cSe?.RequestPhotoPermission(e)
    }
    static CancelCurrentWaitPayItemTimer(e = !0) {
        e && (ModelManager_1.ModelManager.KuroSdkModel.CurrentPayItemName = "", Log_1.Log.CheckInfo()) && Log_1
            .Log.Info("KuroSdk", 27, "CancelCurrentWaitPayItemTimer clearPayItem"), void 0 !== this.ySe && (
                TimerSystem_1.GameplayTimerSystem.Remove(this.ySe), this.ySe = void 0)
    }
    static CancelQueryProductTimer() {
        void 0 !== this.Mhh && (TimerSystem_1.GameplayTimerSystem.Remove(this.Mhh), this.Mhh = void 0)
    }
    static vhh() {
        this.CancelQueryProductTimer(), this.Mhh = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            ModelManager_1.ModelManager.KuroSdkModel.QueryPromise?.IsPending() && ModelManager_1
                .ModelManager.KuroSdkModel.QueryPromise.SetResult(!1), this.Mhh = void 0
        }, PAYDELAY)
    }
    static StartWaitPayItemTimer() {
        this.CancelCurrentWaitPayItemTimer(!1), this.ySe = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            var e, r = ModelManager_1.ModelManager.KuroSdkModel.CurrentPayItemName;
            StringUtils_1.StringUtils.IsBlank(r) || ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(73))
                .SetTextArgs(r), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                .ShowConfirmBoxNew(e)), this.ySe = void 0
        }, ConfigManager_1.ConfigManager.PayItemConfig.GetWaitPaySuccessTime())
    }
    static RequestServerPlayOnlyState() {
        var e = new Protocol_1.Aki.Protocol.Um_,
            e = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27,
                "RequestServerPlayStationPlayOnlyState"), Net_1.Net.Call(23088, e, e => {
                ModelManager_1.ModelManager.KuroSdkModel.SetPlayStationPlayOnlyState(e.Oxa)
            }), new Protocol_1.Aki.Protocol.iTC);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "RequestServerPlayStationPlayOnlyState"), Net_1
            .Net.Call(22332, e, e => {
                ModelManager_1.ModelManager.KuroSdkModel.SetXboxPlayOnlyState(e.cTC)
            })
    }
    static RequestWebSign() {
        var e = new Protocol_1.Aki.Protocol.yv_;
        Net_1.Net.Call(27863, e, e => {
            ModelManager_1.ModelManager.KuroSdkModel.NoticeSign = e?.VE_ ?? "", this.q3l(0)
        })
    }
    static async RequestUpdatePlatformBlockAccount() {
        var e = await this.GetSdkBlockingUser();
        const t = new Array;
        e && e.forEach((e, r) => {
            t.push(r)
        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "上报屏蔽列表", ["length", t.length]);
        e = new Protocol_1.Aki.Protocol.mC_, Info_1.Info.IsPs5Platform() && (e.Srh = t), Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "RequestServerPlayStationPlayOnlyState"), Net_1.Net
            .Call(19462, e, e => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27,
                    "RequestUpdatePlayStationBlockAccount")
            }), e = new Protocol_1.Aki.Protocol.JIC;
        Info_1.Info.IsXboxPlatform() && (e.sTC = t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27,
            "RequestServerPlayStationPlayOnlyState"), Net_1.Net.Call(27119, e, e => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27,
                "RequestUpdatePlayStationBlockAccount")
        })
    }
    static RequestChangeServerPlayStationPlayOnlyState(r) {
        var e = new Protocol_1.Aki.Protocol.Pm_;
        e.Oxa = r, Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27,
            "RequestChangeServerPlayStationPlayOnlyState", ["state", r]), Net_1.Net.Call(18784, e, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19340) : ModelManager_1.ModelManager
                .KuroSdkModel.SetPlayStationPlayOnlyState(r)
        })
    }
    static RequestChangeServerXboxPlayOnlyState(r) {
        var e = new Protocol_1.Aki.Protocol.eTC;
        e.cTC = r, Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27,
            "RequestChangeServerXboxPlayOnlyState", ["state", r]), Net_1.Net.Call(16129, e, e => {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19340), ModelManager_1.ModelManager
                .KuroSdkModel.SetXboxPlayOnlyState(r)
        })
    }
    static uja() {
        return !!ModelManager_1.ModelManager.KuroSdkModel.NeedOpenReviewState
    }
    static TryOpenReview() {
        this.uja() && TimerSystem_1.GameplayTimerSystem.Delay(() => {
            var e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
                    .LastReviewTime) ?? 0,
                r = ConfigManager_1.ConfigManager.CommonConfig.GetReviewCd() ?? 0,
                t = TimeUtil_1.TimeUtil.GetServerTime();
            r < t - e ? (LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1
                .ELocalStorageGlobalKey.LastReviewTime, t), this.cja()) : (Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("KuroSdk", 27, "TryOpenReview", ["currentTime", t], [
                    "lastReviewTime", e
                ], ["cd", r]), ModelManager_1.ModelManager.KuroSdkModel.NeedOpenReviewState = !1)
        }, ModelManager_1.ModelManager.KuroSdkModel.ReviewDelay)
    }
    static cja() {
        var e;
        ModelManager_1.ModelManager.KuroSdkModel.NeedReviewConfirmBox ? ((e = new ConfirmBoxDefine_1
                    .ConfirmBoxDataNew(222))
                .SetCloseFunction(() => {
                    this.cSe && (this.cSe.OpenReview(ModelManager_1.ModelManager.KuroSdkModel
                            .CurrentReviewId), ModelManager_1.ModelManager.KuroSdkModel
                        .NeedOpenReviewState = !1)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(e)) :
            this.cSe && (this.cSe.OpenReview(ModelManager_1.ModelManager.KuroSdkModel.CurrentReviewId),
                ModelManager_1.ModelManager.KuroSdkModel.NeedOpenReviewState = !1)
    }
    static ClientOpenReview() {
        ModelManager_1.ModelManager.KuroSdkModel.NeedOpenReviewState = !0, ModelManager_1.ModelManager
            .KuroSdkModel.ReviewDelay = 1e3, this.TryOpenReview()
    }
    static SetCursor(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "SetCursor", ["path", e]), this.cSe && this.cSe
            .SetCursor(e)
    }
    static Lnl() {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .ReportToServer(1, this.Rnl(KuroSdkData_1.KuroSdkControllerTool.GetRoleInfoData())) :
            KuroSdkController.cSe?.SdkSelectRole()
    }
    static Unl() {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .ReportToServer(0, this.Rnl(KuroSdkData_1.KuroSdkControllerTool.GetCreateRoleInfoData())) :
            KuroSdkController.cSe?.SdkCreateRole()
    }
    static Dnl() {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .ReportToServer(2, this.Rnl(KuroSdkData_1.KuroSdkControllerTool.GetRoleInfoData())) :
            KuroSdkController.cSe?.SdkLevelUpRole()
    }
    static Rnl(e) {
        var r = new PlatformSdkNew_1.ReportRoleData;
        return r.roleId = e.RoleId, r.roleLevel = e.RoleLevel, r.roleName = e.RoleName, r.serverId = e.ServerId,
            r.serverName = e.ServerName, r
    }
    static zZh() {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .BindOnWebViewCloseCallBack(() => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SdkRefreshNoticeRedDot)
            }) : KuroSdkController.cSe?.BindWebViewCloseDelegate(() => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SdkRefreshNoticeRedDot)
            })
    }
    static D3l() {
        return !0
    }
    static k3l() {
        this.D3l() ? this.JZh() : KuroSdkController.cSe?.InitializePostWebView()
    }
    static G3l(e = 0) {
        var r = new LogReportDefine_1.NoticeClickLogEvent,
            r = (ControllerHolder_1.ControllerHolder.LogReportController.LogReport(r), this.D3l());
        r ? this.O3l(e) : KuroSdkController.cSe?.OpenPostWebView()
    }
    static O3l(o = 0) {
        this.F3l((e, r) => {
            var t;
            e ? (t = ModelManager_1.ModelManager.KuroSdkModel.GetNoticeUrl(r, o), this.OpenWebView("",
                    t, !0, !0, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27,
                    "OpenPostWebViewOnClient", ["urlIndex", r])) : Log_1.Log.CheckError() && Log_1.Log
                .Error("KuroSdk", 27, "OpenPostWebViewOnClientFail", ["state", e], ["urlIndex", r])
        }, 0)
    }
    static F3l(o, a = 0) {
        var e;
        !ModelManager_1.ModelManager.KuroSdkModel.GetEntryPointData() || a >= ModelManager_1.ModelManager
            .KuroSdkModel.GetEntryPointData()
            .h5AppUrl.length ? o(!1, a) : (e = ModelManager_1.ModelManager.KuroSdkModel.GetNoticeUrl(a), Http_1
                .Http.Get(e, void 0, (e, r, t) => {
                    e && 200 === r ? o(!0, a) : this.F3l(o, a + 1)
                }))
    }
    static Nrd(a, n, l = 0) {
        Http_1.Http.Get(a, void 0, (e, r, t) => {
            let o = !1;
            (o = e && 200 === r ? o : !0) ? (e = l + 1) < 3 ? this.Nrd(a, n, e) : n(!1, r, t): n(!0, r,
                t)
        })
    }
    static TryInitIntroductionParam() {
        var e;
        this.Vrd || (e = ModelManager_1.ModelManager.KuroSdkModel.GetIntroductionVersionUrl(), Log_1.Log
            .CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "TryInitIntroductionParam", ["url", e]), this.Nrd(
                e, (e, r, t) => {
                    e ? (t = Json_1.Json.Parse(t), ModelManager_1.ModelManager.KuroSdkModel
                            .SetIntroductionData(t)) : (t = ModelManager_1.ModelManager.KuroSdkModel
                            .GetIntroductionVersionUrl(), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk",
                                27, "TryInitIntroductionParam fail", ["state", e], ["code", r], ["url", t])
                            ), this.Vrd = !1
                }))
    }
    static JZh() {
        var e;
        !this.D3l() || "" === (e = ModelManager_1.ModelManager.LoginServerModel.GetCurrentLoginServerId()) ||
            "0" === e || this.V3l || (this.V3l = !0, e = ModelManager_1.ModelManager.KuroSdkModel
                .GetEntryPointUrl(), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27,
                    "TryInitPostWebView", ["url", e]), this.Nrd(e, (e, r, t) => {
                    e ? (t = Json_1.Json.Parse(t), ModelManager_1.ModelManager.KuroSdkModel
                            .SetEntryPointData(t)) : (t = ModelManager_1.ModelManager.KuroSdkModel
                            .GetEntryPointUrl(), Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27,
                                "TryInitPostWebView fail", ["state", e], ["code", r], ["url", t])), this
                        .V3l = !1
                }))
    }
    static k$m(o, a = 0) {
        var e;
        !ModelManager_1.ModelManager.KuroSdkModel.GetEntryPointData() || a >= ModelManager_1.ModelManager
            .KuroSdkModel.GetEntryPointData()
            .apiUrls.length ? o(!1, 0, "") : (e = ModelManager_1.ModelManager.KuroSdkModel
                .GetQueryNoticeRedDotStateUrl(a), Http_1.Http.Get(e, void 0, (e, r, t) => {
                    e && 200 === r ? o(e, r, t) : this.k$m(o, a + 1)
                }))
    }
    static RecoverSdkData() {
        KuroSdkController.cSe?.RecoverSdkData()
    }
    static ShowExternalLogin() {
        KuroSdkController.cSe?.ShowExternalLogin()
    }
    static UnlockSdkTrophy(e) {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            ?.UnlockSdkTrophy(Number(e)) : KuroSdkController.cSe?.UnlockSdkTrophy(e)
    }
    static CheckIfPioneer() {
        var e = this.GetPackageId();
        return void 0 !== e && "" !== e && ConfigManager_1.ConfigManager.CommonConfig.GetPioneerPkgIdList()
            .includes(e)
    }
    static async GetCommunicationRestrictedAsync(e) {
        if (PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn) {
            const r = await PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                .GetCommunicationRestrictedAsync(e);
            return r
        }
        if (!KuroSdkController.cSe) return Promise.resolve(0);
        const r = KuroSdkController.cSe?.CheckPrivilege(2);
        return r ? 0 : 1
    }
    static async OpenMessageBox(e, r, t, o = 0) {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .OpenMessageBox(e, r, t) : (e = KuroSdkController.cSe?.ResolvePrivilege(o), Promise.resolve(e ?? !
                0))
    }
    static async GetThirdPartyLoginInfoAsync() {
        if (PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn) {
            var t = PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                .GetUserId(),
                o = await PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                .GetSdkOnlineId([t]);
            let e = "",
                r = (o && (e = o.get(t) ?? ""), "");
            o = await PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                .GetSdkAccountId([t]);
            return o && (r = o.get(t) ?? ""), [t, e, r]
        }
        return [KuroSdkController.cSe?.GetThirdUserId() ?? "", KuroSdkController.cSe?.GetOnlineId() ?? "",
            KuroSdkController.cSe?.GetThirdUserId() ?? ""
        ]
    }
    static async GetSdkBlockingUser() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .GetSdkBlockingUser() : KuroSdkController.cSe?.GetSdkBlockingUser() ?? Promise.resolve(new Map)
    }
    static SetPlayOnly(e) {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .SetPlayOnly(e) : KuroSdkController.cSe?.SetPlayOnly(e)
    }
    static NeedCheckPlayOnly() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .NeedCheckPlayOnly() : KuroSdkController.cSe?.NeedCheckPlayOnly() ?? !1
    }
    static GetSdkFriendOnlyState() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .GetSdkFriendOnlyState() : KuroSdkController.cSe?.GetSdkFriendOnlyState() ?? !1
    }
    static PlayOnly() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .PlayOnly() : KuroSdkController.cSe?.PlayOnly() ?? !1
    }
    static SaveSdkFriendOnlyState(e) {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .SaveSdkFriendOnlyState(e) : KuroSdkController.cSe?.SaveSdkFriendOnlyState(e)
    }
    static SupportSwitchFriendShowType() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .SupportSwitchFriendShowType() : KuroSdkController.cSe?.SupportSwitchFriendShowType() ?? !1
    }
    static NeedShowThirdPartyId() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .NeedShowThirdPartyId() : KuroSdkController.cSe?.NeedShowThirdPartyId() ?? !1
    }
    static CreatePlayerSession(e) {
        var r;
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? (r = ModelManager_1.ModelManager
            .OnlineModel.GetGameJoinTypeToPlayStationJoinType(), PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            ?.CreatePlayerSession(r, e ?? 0)) : "-1"
    }
    static JoinPlayerSession(e) {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn && PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            ?.JoinPlayerSession(e)
    }
    static SetMultiPlayerActivity(e, r, t, o) {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn || KuroSdkController.cSe?.SetMultiPlayerActivity(
            e, r, t, o)
    }
    static LeavePlayerSession() {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn && PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            ?.LeavePlayerSession()
    }
    static LeaveMultiPlayerActivity() {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn || KuroSdkController.cSe
            ?.LeaveMultiPlayerActivity()
    }
    static GetCommunicationRestricted(e, r) {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1.PlatformSdkManagerNew
            .GetPlatformSdk()
            .GetCommunicationRestricted(e, r) : KuroSdkController.cSe ? r(KuroSdkController.cSe?.CheckPrivilege(
                2) ? 0 : 1) : r(0)
    }
    static CheckPrivilege(e) {
        return !!PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn || !KuroSdkController.cSe || (
            KuroSdkController.cSe?.CheckPrivilege(e) ?? !0)
    }
    static GetPlayerIdByPlayerSessionId(e) {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .GetPlayerIdByPlayerSessionId(e) : KuroSdkController.cSe?.GetSessionId(e) ?? "-1"
    }
    static OpenProfileCard(e) {
        KuroSdkController.cSe?.OpenProfileCard(e)
    }
    static SupportSwitchFriendSearchByThirdPartyId() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .SupportSwitchFriendSearchByThirdPartyId() : KuroSdkController.cSe
            ?.SupportSwitchFriendSearchByThirdPartyId() ?? !1
    }
    static UpdateRecentPlayer(e) {
        KuroSdkController.cSe?.UpdateRecentPlayer(e)
    }
    static CheckIfSingleServerAfterSelect() {
        return KuroSdkController.cSe?.CheckIfSingleServerAfterSelect() ?? !1
    }
    static async SaveSingleServerRegion(e, r, t, o, a) {
        return KuroSdkController.cSe?.SaveSingleServerRegion(e, r, t, o, a) ?? Promise.resolve(!1)
    }
    static async Qvi(e) {
        var r;
        e.LoginCode >= LoginDefine_1.ESdkLoginCode.LoginSuccess && ControllerHolder_1.ControllerHolder
            .KuroSdkController.CheckIfSingleServerAfterSelect() && ((r = await KuroSdkController.cSe
                    ?.GetOnlyRegionInfo(e)) === KuroSdkDefine_1.EMPTY_REGION ? e.LoginCode = LoginDefine_1
                .ESdkLoginCode.LoginFailed : ModelManager_1.ModelManager.LoginServerModel.SetOnlyRegion(r)),
            ControllerHolder_1.ControllerHolder.LoginController.OnSdkLogin(e)
    }
    static async GetUserGeneratedContentRestricted(e) {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.GetPlatformSdk()
            .GetCommunicationRestrictedAsync(e) : KuroSdkController.cSe ? KuroSdkController.cSe?.CheckPrivilege(
                3) ? 0 : 1 : Promise.resolve(0)
    }
    static CA0() {
        var e;
        Info_1.Info.IsXboxPlatform() && (e = KuroSdkController.CheckPrivilege(4), this
            .RequestChangeServerXboxPlayOnlyState(!e))
    }
    static CheckPermission(e, r, t) {
        KuroSdkController.cSe?.CheckPermission(e, r, t)
    }
    static GetExternalToken() {
        return KuroSdkController.cSe?.GetExternalToken() ?? ""
    }
    static async GetExternalCollectionId() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? "" : Promise.resolve(KuroSdkController
            .cSe?.GetExternalCollectionId() ?? "")
    }
}
exports.KuroSdkController = KuroSdkController, (_a = KuroSdkController)
    .cSe = void 0, KuroSdkController.fSe = !1, KuroSdkController.SSe = !1, KuroSdkController.IsKick = !1,
    KuroSdkController.CXn = void 0, KuroSdkController.a3d = void 0, KuroSdkController.ySe = void 0, KuroSdkController
    .Mhh = void 0, KuroSdkController.sSe = !1, KuroSdkController.sKe = void 0, KuroSdkController.B3l = void 0,
    KuroSdkController.b3a = e => {
        _a.q7e(e * TimeUtil_1.TimeUtil.Millisecond)
    }, KuroSdkController.A0l = () => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "ApplicationHasReactivatedDelegate"), ControllerHolder_1
            .ControllerHolder.PayItemController.RequestSdkCheckout(2);
        var e = new PlatformSdkReportData_1.PlatformReportTerminateGame;
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .ReportToThirdParty(e)
    }, KuroSdkController.gXn = () => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "AndroidScreenChangeCallBack"), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.OnAndroidConfigurationChange);
        var e = UiLayer_1.UiLayer.UiRootItem?.GetRenderCanvas();
        e && Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "旋转后LguiCanvasViewPort", ["viewPortX", e
            .GetViewportSize()
            .X
        ], ["viewPortY", e.GetViewportSize()
            .Y
        ])
    }, KuroSdkController.h3d = e => {
        KuroSdkController.CanUseSdk() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("KuroSdk", 27, "ShowVirtualKeyboard",
            ["state", e]), UE.KuroSDKStaticLibrary.ShowVirtualKeyboard(e))
    }, KuroSdkController.Gro = () => {
        ModelManager_1.ModelManager.KuroSdkModel?.UpdateActivityProgress()
    }, KuroSdkController.RefreshMultiPlayerActivity = () => {
        var e, r;
        Info_1.Info.IsXboxPlatform() && (e = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), e = ControllerHolder_1
                .ControllerHolder.OnlineController.GetPlayerIdByPlayerSessionId(e.toString()), Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("KuroSdk", 27, "RefreshMultiPlayerActivity", ["playerSession", e], [
                    "ModelManager.OnlineModel!.GetIsMyTeam()", ModelManager_1.ModelManager.OnlineModel.GetIsMyTeam()
                ], ["ModelManager.GameModeModel!.IsMulti", ModelManager_1.ModelManager.GameModeModel.IsMulti], [
                    "ModelManager.OnlineModel!.GetGameJoinTypeToPlayStationJoinType()", ModelManager_1.ModelManager
                    .OnlineModel.GetGameJoinTypeToPlayStationJoinType()
                ]), r = ModelManager_1.ModelManager.KuroSdkModel.GetRoomRestriction(), ModelManager_1.ModelManager
                .OnlineModel.GetIsMyTeam()) && ModelManager_1.ModelManager.GameModeModel.IsMulti && _a
            .SetMultiPlayerActivity(ModelManager_1.ModelManager.OnlineModel.GetCurrentTeamSize(), ModelManager_1
                .ModelManager.OnlineModel.TeamMaxSize, e, r)
    }, KuroSdkController.kbm = e => {
        _a.OpenExternalUrl(e)
    }, KuroSdkController.qbm = (e, r, t, o, a) => {
        _a.OpenWebView(e, r, t, o, a)
    }, KuroSdkController.Hig = r => {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            ?.GetSdkBlockingUser()
            .then(e => {
                e = JSON.stringify(Object.fromEntries(e));
                EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsResponseSdkBlockingUserData,
                    r, e ?? ""), Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "jsonResult", [
                    "jsonResult", e
                ])
            })
    }, KuroSdkController.jig = (r, e) => {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            ?.GetTargetRelation(e)
            .then(e => {
                e = JSON.stringify(Object.fromEntries(e));
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("KuroSdk", 27, "jsonResult", ["jsonResult", e]),
                    EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                        .TsResponseSdkTargetRelationData, r, e ?? "")
            })
    }, KuroSdkController.$ig = (r, e) => {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            ?.GetCommunicationRestrictedAsync(e)
            .then(e => {
                EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                    .TsResponseCommunicationRestricted, r, e)
            })
    }, KuroSdkController.Wig = e => {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .GetCommunicationRestricted(e, e => {
                EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                    .TsResponseCommunicationRestrictedSync, e)
            })
    }, KuroSdkController.Qig = () => {
        var e = PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .PlayOnly();
        EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsResponseSdkPlayOnlyState, e)
    }, KuroSdkController.Kig = () => {
        var e = PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .GetSdkFriendOnlyState();
        EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsResponseSdkFriendOnlyState, e)
    }, KuroSdkController.Xig = e => {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .SaveSdkFriendOnlyState(e)
    }, KuroSdkController.DSe = (e, r, t) => {
        Platform_1.Platform.IsPs5Platform() && ModelManager_1.ModelManager.KuroSdkModel?.UpdateActivityProgress(e)
    }, KuroSdkController.FWe = () => {
        _a.q3l(0)
    }, KuroSdkController.xkt = () => {
        _a.RequestServerPlayOnlyState(), _a.RequestUpdatePlatformBlockAccount(), _a.RequestWebSign(), _a.CA0(), _a
            .TryInitIntroductionParam()
    }, KuroSdkController.lqt = () => {
        _a.cSe && _a.cSe.SetGamePadMode(Info_1.Info.IsInGamepad())
    }, KuroSdkController.b3l = () => {
        _a.q3l(0)
    }, KuroSdkController.gSe = e => {
        var r = ConfigManager_1.ConfigManager.PayItemConfig.GetCurrentRegionPayConfigList();
        const t = new Array;
        r?.forEach(e => {
            t.push(e.ProductId)
        }), ControllerHolder_1.ControllerHolder.PayItemController.QueryProductInfoAsync(t), _a.w3l()
    }, KuroSdkController.CSe = () => {
        (PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn || _a.CanUseSdk() && _a.fSe) && _a.PostKuroSdkEvent(10)
    }, KuroSdkController.OnSdkPayEnd = (e, r) => {
        e && "" !== ModelManager_1.ModelManager.KuroSdkModel.CurrentPayItemName && _a.StartWaitPayItemTimer()
    }, KuroSdkController._ja = e => {
        ModelManager_1.ModelManager.KuroSdkModel.NeedOpenReviewState = !0, ModelManager_1.ModelManager.KuroSdkModel
            .ReviewDelay = e.qKn, ModelManager_1.ModelManager.KuroSdkModel.CurrentReviewId = e.s5n, e.h5n !==
            GACHATYPE && _a.TryOpenReview()
    }, KuroSdkController.Vrd = !1, KuroSdkController.V3l = !1, KuroSdkController.q3l = e => {
        1 === ModelManager_1.ModelManager.GameModeModel?.LoadingPhase && "" !== ModelManager_1.ModelManager.KuroSdkModel
            .NoticeSign && _a.k$m((e, r, t) => {
                e ? (e = Json_1.Json.Parse(t), ModelManager_1.ModelManager.KuroSdkModel.NoticeRedDotState = e
                    .data) : ModelManager_1.ModelManager.KuroSdkModel.NoticeRedDotState = !1, EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.SdkPostWebViewRedPointRefresh)
            })
    };
//# sourceMappingURL=KuroSdkController.js.map
