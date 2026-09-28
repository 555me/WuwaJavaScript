"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HotFixManager = exports.mobileResourceQualityTiers = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
LauncherConfigLib_1 = require("../../Define/LauncherConfigLib");
LauncherSdk_1 = require("../../HotPatchKuroSdk/LauncherSdk");
HotPatchLogReport_1 = require("../../HotPatchLogReport");
LauncherHttp_1 = require("../../LauncherHttp");
LauncherLogUpload_1 = require("../../LogUpload/LauncherLogUpload");
LauncherUploadDefine_1 = require("../../LogUpload/LauncherUploadDefine");
LauncherNoticeUtils_1 = require("../../Notice/LauncherNoticeUtils");
Platform_1 = require("../../Platform/Platform");
PlatformSdkManagerNew_1 = require("../../Platform/PlatformSdk/PlatformSdkManagerNew");
RemoteConfig_1 = require("../../RemoteConfig");
LauncherServer_1 = require("../../Server/LauncherServer");
AppUtil_1 = require("../../Update/AppUtil");
LanguageUpdateManager_1 = require("../../Update/LanguageUpdateManager");
PackSelectionTables_1 = require("../../Update/ResourceDiffUpdate/Config/PackSelectionTables");
ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager");
LauncherDeviceTierLib_1 = require("../../Util/LauncherDeviceTierLib");
LauncherLanguageLib_1 = require("../../Util/LauncherLanguageLib");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherSerialize_1 = require("../../Util/LauncherSerialize");
LauncherStorageLib_1 = require("../../Util/LauncherStorageLib");
SdkProtocolView_1 = require("../SdkView/SdkProtocolView");
HotFixSubPackageDefine_1 = require("./HotFixSubPackageDefine");
HotFixUiView_1 = require("./HotFixUiView");
GB_BYTES = 1024 ** 3;
MB_BYTES = 1048576;
LOGINURL_TIMEOUT = 3;
LOGIN_BUTTON_SHOW_TIME = 30;
LOGIN_SUCCESS = 1;
HOTFIX_LOGIN = "hot_fix_login";
errorDialogIds = new Set(["DownloadIndexFileFailed", "BinPatchFailed", "DownloadResourcePatchFailed", "MoveFilesFailed", "EvaluateDownloadResourcePatchFailed", "NetworkDetection_Http_Wrong", "NetworkDetection_Udp_Wrong", "GetResourceInfoFailed", "ValidateResourceFailed", "ResolveIndexFileFailed", "NetworkDetection_Domain_Wrong", "GetRemoteConfigFailed", "GetRemoteVersionFailed"]);
exports.mobileResourceQualityTiers = [LauncherDeviceTierLib_1.ETier.SD, LauncherDeviceTierLib_1.ETier.HD];
class HotFixManager
{
    constructor()
    {
        this.cyr = !1;
        this.$mM = !1;
        this.IVg = !1;
        this.RefreshViewLoginStateBeforeLogin = () =>
        {
            this.IVg = !1;
            this.WaitFrame(LOGIN_BUTTON_SHOW_TIME).then(() =>
            {
                this.IVg || (this.dyr.SetProgressActive(!1); this.dyr.RefreshLoginStateBeforeLogin())
            })
        };
        this.RefreshViewLoginStateOnLoginSuccess = () =>
        {
            this.IVg = !0;
            this.dyr.RefreshLoginStateOnLoginSuccess()
        };
        this.myr = () =>
        {
            this.dyr.GetUploadLogToggleOn() && !this.$mM && (this.$mM = !0; this.C8y());
            this.dyr.SetConfirmationItemActive(!1)
        }
    }
    static GetSupportedResourceQualityTiers()
    {
        return LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetDeviceSupportTiers()
    }
    static IsResourceQualityTierSupported(e)
    {
        return this.GetSupportedResourceQualityTiers().includes(e)
    }
    static GetRecommendTier()
    {
        return LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetRecommendedTier()
    }
    static IsMobileHighEndDevice()
    {
        return 1 < LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetDeviceSupportTiers().length
    }
    static IsTierEnabled()
    {
        return RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled()
    }
    static get LocalResourceQualityTier()
    {
        return RemoteConfig_1.RemoteInfo.ActiveTier
    }
    static GetLocalResourceQualityTier()
    {
        return LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetActiveTier()
    }
    static GetTargetResourceQualityTier()
    {
        return LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.TargetResourceQualityTier)
    }
    static SetTargetResourceQualityTier(e)
    {
        LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.TargetResourceQualityTier, e)
    }
    static GetResourceQualityTierLabelOf(e)
    {
        switch (e)
        {
            case LauncherDeviceTierLib_1.ETier.UHD:
                return "UHD";
            case LauncherDeviceTierLib_1.ETier.HD:
                return "HD";
            case LauncherDeviceTierLib_1.ETier.SD:
                return "SD";
            default:
                return
        }
    }
    static GetLocalResourceQualityTierLabel()
    {
        return HotFixManager.GetResourceQualityTierLabelOf(this.LocalResourceQualityTier)
    }
    static GetResourceQualityTierTextId(e)
    {
        switch (e)
        {
            case LauncherDeviceTierLib_1.ETier.UHD:
                return "ResourceQualityTier_Ultimate";
            case LauncherDeviceTierLib_1.ETier.HD:
                return "ResourceQualityTier_HD";
            default:
                LauncherDeviceTierLib_1.ETier.SD;
                return "ResourceQualityTier_Smooth"
        }
    }
    static GetResourceQualityTierName(e)
    {
        return LauncherConfigLib_1.LauncherConfigLib.GetHotPatchText(HotFixManager.GetResourceQualityTierTextId(e)) ?? ""
    }
    static GetResourceQualityTierInstalledSize(e)
    {
        return ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetTierPacksSavedSize(e)
    }
    static ByteToGbNumber(e)
    {
        e = Number(e);
        return e <= 0 ? "0" : (e / GB_BYTES).toFixed(2).replace(/\.?0+$/, "")
    }
    SetNetworkType(e)
    {
        this.Cyr = e
    }
    GetNetworkType()
    {
        return this.Cyr
    }
    async Init(e)
    {
        this.dyr = new HotFixUiView_1.HotFixUiView, await this.dyr.InitAsync(e);
        this.dyr.SetLoginInButtonActive(!1);
        this.dyr.SetMaskButtonCallBack(() =>
        {
            this.cyr ? this.dyr.SetConfirmationItemActive(!0) : this.dyr?.GetLoginButtonActive() && (LauncherLog_1.LauncherLog.Info("HotFixView-MaskButtonCallBack"); this.dyr?.OnBtnLoginClick())
        });
        HotFixManager.TVg = 0;
        HotFixManager.wDf = this
    }
    static async SdkLogin(t; i = !1)
    {
        return UE.KuroVariableFunctionLibrary.HasStringValue("back_to_game") ? (LauncherLog_1.LauncherLog.Info("HotFixManager-needBackToGame为True，不执行热更登录"), Promise.resolve()) : (LauncherLog_1.LauncherLog.Info("HotFixManager-SdkLogin"); this.GetHotFixSdkLoginState() && (LauncherSdk_1.LauncherSdk.Get().Logout(); this.SaveHotFixSdkLoginState(!1)), new Promise(e =>
        {
            !(0, LauncherSdk_1.canUseSdk)() || Platform_1.Platform.IsCloudGame() ? (LauncherLog_1.LauncherLog.Info("HotFix阶段-SDK登录-SDK未开启-或者云游戏"), e()) : (LauncherLog_1.LauncherLog.Info("尝试HotFix阶段进行Sdk登录"); this.RDf = t, i || (this.FTf = e), LauncherSdk_1.LauncherSdk.Get().Login(this.RefreshLoginStateOnLogin))
        }))
    }
    static get LoginData()
    {
        return this.rFf
    }
    static SaveHotFixSdkLoginState(e)
    {
        UE.KuroVariableFunctionLibrary.HasBoolValue(HOTFIX_LOGIN) && UE.KuroVariableFunctionLibrary.RemoveBoolValue(HOTFIX_LOGIN), UE.KuroVariableFunctionLibrary.SetBoolValue(HOTFIX_LOGIN, e)
    }
    static GetHotFixSdkLoginState()
    {
        var e;
        return !!UE.KuroVariableFunctionLibrary.HasBoolValue(HOTFIX_LOGIN) && (e = (0, puerts_1.$ref)(!1), UE.KuroVariableFunctionLibrary.GetBoolValue(HOTFIX_LOGIN, e), (0, puerts_1.$unref)(e))
    }
    static iFf()
    {
        this.rFf ? LauncherServer_1.LauncherServer.RequestSuggestServerData(this.rFf.Uid; this.rFf.UserName; this.rFf.Token; e =>
        {
            LauncherLog_1.LauncherLog.Info("HotFix阶段获取推荐服务器", ["result", e.name]);
            this.bVg = e;
            this.L9c = 0;
            this.RVg()
        }) : (LauncherLog_1.LauncherLog.Error("HotFix阶段RequestSuggestServerData失败，没有登录数据"); this.LaunchSubPackageHttpData = void 0; this.FTf())
    }
    static RVg()
    {
        var e;
        this.TVg++, LauncherLog_1.LauncherLog.Info("HotFix阶段GetLoginSubPackageDownLoadHttpData", ["GetLoginSubPackageDownLoadHttpDataTimes";
this.TVg]), 3 < this.TVg ? (LauncherLog_1.LauncherLog.Info("HotFix阶段GetLoginSubPackageDownLoadHttp，请求Http次数过多,直接全量下载"); this.LaunchSubPackageHttpData = void 0; this.FTf()) : this.bVg ? !this.bVg.LoginUrl || this.L9c >= this.bVg.LoginUrl.length ? (LauncherLog_1.LauncherLog.Info("HotFix阶段GetLoginSubPackageDownLoadHttp，备用LoginUrl不足,直接全量下载"); this.FTf()) : (this.LaunchSdkLoginServerIp = this.bVg.LoginUrl[this.L9c]; this.LaunchSdkLoginServerIp && "" !== this.LaunchSdkLoginServerIp ? (LauncherServer_1.LauncherServer.SaveLoginRegion(this.rFf.Uid; this.bVg.Region); e = this.BuildSubPackageHttp(this.rFf.Uid; this.rFf.UserName; this.rFf.Token), LauncherLog_1.LauncherLog.Debug("HotFix阶段获取分包Http", ["http", e]), HotPatchLogReport_1.HotPatchLogReport.ReportLoginProcessLink(LauncherSdk_1.LauncherSdk.Get().LauncherTraceId; this.rFf.Uid; this.rFf.UserName, "start_hotfix_login_http", 0), LauncherHttp_1.LauncherHttp.GetAsync(e, void 0, LOGINURL_TIMEOUT).then(e =>
        {
            var t;
            LauncherHttp_1.LauncherHttp.IsConnectionInvalid(e) ? (this.LDf(!1), LauncherLog_1.LauncherLog.Error("HotFix阶段获取分包Http-连接服务器失败"), HotPatchLogReport_1.HotPatchLogReport.ReportLoginProcessLink(LauncherSdk_1.LauncherSdk.Get().LauncherTraceId; this.rFf.Uid; this.rFf.UserName, "serverFail_hotfix_login_http", e.Code)) : (t = LauncherSerialize_1.LauncherJson.Parse(e.Data)) ? 0 < t.code ? (this.LDf(!1), LauncherLog_1.LauncherLog.Error("HotFix阶段获取分包Http-Result异常"), HotPatchLogReport_1.HotPatchLogReport.ReportLoginProcessLink(LauncherSdk_1.LauncherSdk.Get().LauncherTraceId; this.rFf.Uid; this.rFf.UserName, "failCode_hotfix_login_http", e.Code)) : (this.LaunchSubPackageHttpData = new HotFixSubPackageDefine_1.SubPackageHttpData; this.LaunchSubPackageHttpData.UserId = t.userId; this.LaunchSubPackageHttpData.Sex = t.sex; this.LaunchSubPackageHttpData.NeedConfirmQuestIdSet = t.needConfirmQuestIdSet; this.LaunchSubPackageHttpData.FinishQuestIdSet = t.finishQuestIdSet; this.LaunchSubPackageHttpData.CurrentBlockIdSet = t.currentBlockIdSet; this.LaunchSubPackageHttpData.Positions = t.positions; this.LaunchSubPackageHttpData.Mp4FinishQuestFlag = t.mp4FinishQuestFlag; this.LaunchSubPackageHttpData.CurRecallId = t.curRecallId, LauncherLog_1.LauncherLog.Info("HotFix阶段获取分包Http-成功", ["LaunchSubPackageHttpData";
this.LaunchSubPackageHttpData]), HotPatchLogReport_1.HotPatchLogReport.ReportLoginProcessLink(LauncherSdk_1.LauncherSdk.Get().LauncherTraceId; this.rFf.Uid; this.rFf.UserName, "success_hotfix_login_http", e.Code); this.LDf(!0)) : (this.LDf(!1), LauncherLog_1.LauncherLog.Error("HotFix阶段获取分包Http-反序列化失败"), HotPatchLogReport_1.HotPatchLogReport.ReportLoginProcessLink(LauncherSdk_1.LauncherSdk.Get().LauncherTraceId; this.rFf.Uid; this.rFf.UserName, "jsonFail_hotfix_login_http", e.Code))
        })) : (this.LDf(!1), LauncherLog_1.LauncherLog.Error("HotFix阶段获取推荐服务器Ip失败"))) : (LauncherLog_1.LauncherLog.Error("HotFix阶段获取推荐服务器数据为空"); this.FTf())
    }
    static LDf(e)
    {
        e ? (LauncherLog_1.LauncherLog.Info("HotFix阶段登录-等待Promise结束", ["Resolve";
this.FTf]); this.FTf()) : this.wDf?.ShowDialog(!0, "HotFixTipsTitle", "SubPackageHttp_Fail_Content", "SubPackageHttp_Fail_ButtonText_0", "SubPackageHttp_Fail_ButtonText_1", void 0).then(e =>
        {
            e ? (LauncherLog_1.LauncherLog.Info("HotFix阶段获取分包资源Http失败，尝试重新获取HTTP"); this.L9c++; this.RVg()) : (LauncherLog_1.LauncherLog.Info("HotFix阶段获取分包资源Http失败，直接全量下载"); this.LaunchSubPackageHttpData = void 0; this.FTf())
        })
    }
    static BuildSubPackageHttp(e, t, i)
    {
        var a = this.GetServerPort();
        r = this.LaunchSdkLoginServerIp;
        o = encodeURIComponent(t);
        n = UE.KuroStaticLibrary.HashStringWithSHA1(i);
        t = (LauncherLog_1.LauncherLog.Info("BuildSubPackageHttp", ["uId", e], ["userName", t], ["token", n]), UE.KuroSDKManager.GetBasicInfo()?.DeviceId);
        return (r.startsWith("http") ? r : `http://${r}:` + a) + `/api/getResourcePackageInfo?loginType=1&userId=${e}&userName=${o}&token=${i}&deviceId=${t}&loginTraceId=` + LauncherSdk_1.LauncherSdk.Get().LauncherTraceId
    }
    static GetServerPort()
    {
        var e = "5500";
        t = UE.KismetSystemLibrary.GetCommandLine().split(" ");
        i = t.indexOf("-LocalGameServerStartPort");
        return -1 === i || i + 1 >= t.length || (t = parseInt(t[i + 1], 10), isNaN(t)) ? e : (t + 1).toString()
    }
    async CloseHotFix()
    {
        await this.dyr.Hide();
        this.dyr.Destroy()
    }
    Destroy()
    {
        this.dyr.Destroy();
        this.dyr = void 0
    }
    async ShowInfo(e, t, ...i)
    {
        this.gyr();
        this.dyr.SetProgressLeftActive(!0);
        this.dyr.SetProgressRightActive(!1), t && 0 < t.length && this.dyr.SetProgressLeftTips(t, ...i), e ? this.dyr.UpdateProgressRate(0) : this.dyr.SetProgressActive(!1), await this.WaitFrame()
    }
    async UpdateProgress(e, t, i, ...a)
    {
        this.dyr.SetProgressLeftTips(i, ...a);
        this.dyr.SetProgressActive(!0);
        this.dyr.UpdateProgressRate(t), (e || 1 <= t) && await this.WaitFrame()
    }
    async UpdatePatchDownProgress(e, t, i, a, r, o)
    {
        this.dyr.SetProgressText("PatchDownload", r, o);
        this.dyr.SetPatchText("PatchDownID", i);
        this.dyr.SetSpeedText("PatchDownSpeed", a);
        this.dyr.SetProgressActive(!0);
        this.dyr.UpdateProgressRate(t), (e || 1 <= t) && await this.WaitFrame()
    }
    ShowToolView()
    {
        LauncherLog_1.LauncherLog.Info("SetToolWindowActive", ["value", !0], ["this.HotFixView";
this.dyr]);
        this.dyr.SetToolWindowActive(!0)
    }
    SetDownLoadActive(e)
    {
        this.dyr.SetDownLoadActive(e)
    }
    SetFreeSpaceTipsPopActive(e)
    {
        this.dyr.SetFreeSpaceTipsPopActive(e)
    }
    async ShowDialog(t, i, a, r, o, n, ...s)
    {
        if (LauncherNoticeUtils_1.LauncherNoticeUtils.CloseNotice(a), UE.KuroVariableFunctionLibrary.HasStringValue("back_to_game") && (UE.KuroAudioStatics.SetState("reconnect_auto_login", "not_in_auto_login"), UE.KuroVariableFunctionLibrary.RemoveStringValue("back_to_game"); e = (0, puerts_1.$ref)(void 0), UE.KuroVariableFunctionLibrary.GetObject("loading_widget", e)) && (UE.KuroVariableFunctionLibrary.RemoveObject("loading_widget"), (e = (0, puerts_1.$unref)(e))?.IsValid()) && e.RemoveFromParent(), Platform_1.Platform.IsCloudGameRunningHotPatch()) return "HotFixRestartToCompleteHotFix" === a ? AppUtil_1.AppUtil.QuitGameOnPatchSuccess(a) : AppUtil_1.AppUtil.QuitGame(a), !0;
        if (this.cyr) throw new Error("已经有对话框，处理打开状态了，不能有新的对话框覆盖之前的。");
        var e = this.g8y(a);
        e && this.dyr.SetUploadLogToggleActive(!0);
        try
        {
            var h = new HotPatchLogReport_1.HotPatchLog;
            c = (h.s_step_id = "start_hotpatch_dialog",
            {
                content: a,
                args: s
            });
            h.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(c), HotPatchLogReport_1.HotPatchLogReport.Report(h);
            this.cyr = !0;
            this.dyr.SetRepairButtonEnable(!0);
            let e = !1;
            this.dyr.SetConfirmationTitle(i);
            this.dyr.SetConfirmationContent(a, ...s);
            this.dyr.SetConfirmationCloseButtonActive(!0);
            e = t ? Platform_1.Platform.IsXboxPlatform() && "HotFixQuit" === r ? (this.dyr.SetConfirmationMiddleButtonText(o), await this.pyr(!0)) : (this.dyr.SetConfirmationLeftButtonText(r); this.dyr.SetConfirmationRightButtonText(o), await this.fyr(!0)) : (this.dyr.SetConfirmationMiddleButtonText(n), await this.pyr(!0)), await this.WaitFrame();
            var u = new HotPatchLogReport_1.HotPatchLog;
            _ = (u.s_step_id = "end_hotpatch_dialog",
            {
                success: !0,
                info:
                {
                    content: a,
                    args: s,
                    selectRet: e
                }
            });
            return u.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(_), HotPatchLogReport_1.HotPatchLogReport.Report(u), e
        }
        finally
        {
            this.f8y(), e && this.dyr.SetUploadLogToggleActive(!1)
        }
    }
    g8y(e)
    {
        return errorDialogIds.has(e)
    }
    f8y()
    {
        this.cyr = !1;
        this.$mM = !1;
        this.dyr.SetConfirmationItemActive(!1);
        this.dyr.SetRepairButtonEnable(!1)
    }
    C8y()
    {
        LauncherLogUpload_1.LauncherLogUpload.SendLog(void 0,
        {
            Reason: LauncherUploadDefine_1.ELauncherLogUploadReason.ErrorPopup
        })
    }
    ShowNoticeWindow(e)
    {
        LauncherNoticeUtils_1.LauncherNoticeUtils.OpenNotice(e)
    }
    static ShowNoticeWindowByUser()
    {
        LauncherNoticeUtils_1.LauncherNoticeUtils.OpenNoticeByUser()
    }
    async vyr()
    {
        return new Promise(e =>
        {
            this.dyr.SetNextFrameCallback(() =>
            {
                e()
            }, 0)
        })
    }
    async WaitFrame(t = 1)
    {
        if (!(t <= 0))
            for (let e = 0; e < t; e++) await this.vyr()
    }
    gyr()
    {
        this.dyr.SetContainerItemActive(!0);
        this.dyr.SetConfirmationItemActive(!1)
    }
    async fyr(t)
    {
        return this.dyr.SetConfirmationLeftButtonActive(!0);
        this.dyr.SetConfirmationRightButtonActive(!0);
        this.dyr.SetConfirmationMiddleButtonActive(!1);
        this.dyr.SetConfirmationItemActive(!0), new Promise(e =>
        {
            this.dyr.SetConfirmationLeftButtonCallBack(() =>
            {
                this.myr(), e(!1)
            });
            this.dyr.SetConfirmationRightButtonCallBack(() =>
            {
                this.myr(), e(!0)
            }), t && this.dyr.SetConfirmationCloseButtonCallBack(() =>
            {
                this.myr();
                this.ShowInfo(!1, "DownloadContinue")
            })
        })
    }
    async pyr(t)
    {
        return this.dyr.SetConfirmationLeftButtonActive(!1);
        this.dyr.SetConfirmationRightButtonActive(!1);
        this.dyr.SetConfirmationMiddleButtonActive(!0);
        this.dyr.SetConfirmationItemActive(!0), new Promise(e =>
        {
            this.dyr.SetConfirmationMiddleButtonCallBack(() =>
            {
                this.myr(), e(!0)
            }), t && this.dyr.SetConfirmationCloseButtonCallBack(() =>
            {
                this.myr();
                this.ShowInfo(!1, "DownloadContinue")
            })
        })
    }
    async ShowPrivacyProtocolView()
    {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk().NeedPrivacyProtocol() ? PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk().GetPrivacyAgreeState() ? (LauncherLog_1.LauncherLog.Info("PlatformSdkManagerNew.GetPlatformSdk().GetPrivacyAgreeState() true"), !0) : new Promise(e =>
        {
            var t = SdkProtocolView_1.SdkProtocolViewData.CreateViewData(() =>
            {
                LauncherLog_1.LauncherLog.Info("Sdk同意协议");
                this.dyr?.SetProtocolViewViewState(!1), PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk().SavePrivacyAgreeState(!0), e(!0)
            }, () =>
            {
                LauncherLog_1.LauncherLog.Info("Sdk拒绝协议");
                this.dyr?.SetProtocolViewViewState(!1), PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk().SavePrivacyAgreeState(!1), e(!1)
            });
            this.dyr?.ShowProtocolView(t)
        }) : (LauncherLog_1.LauncherLog.Info("PlatformSdkManagerNew.GetPlatformSdk().NeedPrivacyProtocol() false"), !0)
    }
    static SetLocalText(e, i, ...a)
    {
        i = LauncherConfigLib_1.LauncherConfigLib.GetHotPatchText(i);
        if (void 0 === i) e.SetText("");
        else
        {
            let t = i;
            if (a)
                for (let e = 0; e < a.length; e++)
                {
                    var r = a[e];
                    o = `{${e}}`;
                    t = t.split(o).join(r)
                }
            e.SetText(t)
        }
    }
    TryShowNoticeBtn()
    {
        var e = LauncherNoticeUtils_1.LauncherNoticeUtils.CheckGrayBoxHit();
        this.dyr?.SetNoticeBtnActive(e)
    }
    static ByteConverter(e)
    {
        return e < 0 ? "<0.01MB" : (e = Number(e), (e = +GB_BYTES <= e ?
        {
            Value: e / GB_BYTES,
            Unit: "GB"
        } :
        {
            Value: e / MB_BYTES,
            Unit: "MB"
        }).Value.toFixed(2).replace(/\.?0+$/, "") + " " + e.Unit)
    }
    static GetCanCleanSceneIdList()
    {
        if (!ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit()) return [];
        var e = [];
        const t = ResourceUpdateManager_1.ResourceDiffUpdaterManager.BlockModule.GetCoreBlockIds(ResourceUpdateManager_1.ResourceDiffUpdaterManager.Context);
        for (const i of PackSelectionTables_1.downLoadSubPackageTable.GetAll() ?? []) 2 !== i.Type || i.Area.some(e => t.has(e)) || e.push(i.Id);
        return e
    }
    static GetCanCleanVideoSpace()
    {
        var e = ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.GetUnusedVideos(ResourceUpdateManager_1.ResourceDiffUpdaterManager.Context.finishedQuests);
        return ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.GetLocalSizeByVideoIds(e)
    }
    static GetSubPackageSpace(e)
    {
        var e = PackSelectionTables_1.downLoadSubPackageTable.GetById(e)?.Area ?? [];
        t = new Set;
        for (const a of e)
        {
            var i = ResourceUpdateManager_1.ResourceDiffUpdaterManager.BlockModule.GetBlockPackName(a);
            i && t.add(i)
        }
        return ResourceUpdateManager_1.ResourceDiffUpdaterManager.BlockModule.GetLocalSize([...t])
    }
    static GetAllCanClearSpace()
    {
        var e = this.GetCanCleanSceneIdList();
        let t = BigInt(0);
        for (const i of e) t += HotFixManager.GetSubPackageSpace(i);
        e = HotFixManager.GetCanCleanVideoSpace();
        return t = (t += e) + HotFixManager.GetAllCanClearVoiceSpace()
    }
    static GetAllCanClearVoiceSpace()
    {
        let e = BigInt(0);
        var t = LauncherLanguageLib_1.LauncherLanguageLib.GetPackageAudioLanguage();
        i = LauncherLanguageLib_1.LauncherLanguageLib.GetAllLanguageDefines();
        a = new Set;
        for (const n of i)
        {
            var r;
            o = n.AudioCode;
            a.has(o) || (a.add(o), o !== t && (r = LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(o)) && 2 === r.Status && (o = ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.GetLocalSizeByAudioCode(o), Number(o) <= 0 || (e += r.TotalDiskSize)))
        }
        return e
    }
    static ClearSubPackage(e, t)
    {
        let i = t ? Number(this.GetCanCleanVideoSpace()) : 0;
        for (const s of e) i += Number(this.GetSubPackageSpace(s));
        var a = [];
        r = new Set;
        for (const h of e)
            for (const c of PackSelectionTables_1.downLoadSubPackageTable.GetById(h).Area)
            {
                var o = ResourceUpdateManager_1.ResourceDiffUpdaterManager.BlockModule.GetBlockPackName(c);
                o && (r.add(o), (o = new HotPatchLogReport_1.MobileResCleanUpStateLogContentData).Type = 1; o.Id = c, a.push(o))
            }
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.BlockModule.Delete([...r]), t)
        {
            e = ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.GetUnusedVideos(ResourceUpdateManager_1.ResourceDiffUpdaterManager.Context.finishedQuests);
            for (const u of e)
            {
                var n = new HotPatchLogReport_1.MobileResCleanUpStateLogContentData;
                n.Type = 2;
                n.Id = u, a.push(n)
            }
            ResourceUpdateManager_1.ResourceDiffUpdaterManager.VideoModule.DeleteByVideoIds(e)
        }
        new HotPatchLogReport_1.MobileResCleanUpStateLog(Math.floor(i / MB_BYTES); this.LoginData?.Uid ?? "", ResourceUpdateManager_1.ResourceDiffUpdaterManager.TraceId.toString(), a, 1).Report(), new HotPatchLogReport_1.MobileResCleanUpFinishStateLog(this.LoginData?.Uid ?? "", ResourceUpdateManager_1.ResourceDiffUpdaterManager.TraceId.toString()).Report()
    }
}
exports.HotFixManager = HotFixManager, (_a = HotFixManager).HandleAutoClear = !1;
HotFixManager.SelectResourceQualityTier = LauncherDeviceTierLib_1.ETier.None;
HotFixManager.ApplyTierChangeHandler = void 0;
HotFixManager.MobilePreDownloadApplyTierChangeHandler = void 0;
HotFixManager.wDf = void 0;
HotFixManager.FTf = void 0;
HotFixManager.RDf = void 0;
HotFixManager.LaunchSdkLoginServerIp = "";
HotFixManager.LaunchSubPackageHttpData = void 0;
HotFixManager.rFf = void 0;
HotFixManager.RefreshLoginStateOnLogin = e =>
{
    _a.FTf ? e.LoginCode >= LOGIN_SUCCESS ? (LauncherLog_1.LauncherLog.Info("HotFix阶段进行Sdk登录成功"), _a.SaveHotFixSdkLoginState(!0), _a.RDf?.(); _a.RDf = void 0; _a.rFf = e, ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() ? _a.iFf() : (LauncherLog_1.LauncherLog.Info("HotFix阶段进行Sdk登录成功后 - 分包灰度未命中"), _a.FTf?.())) : (LauncherLog_1.LauncherLog.Warn("HotFix阶段进行Sdk登录失败 - 直接全量下载资源"); _a.LaunchSubPackageHttpData = void 0, _a.FTf?.()) : LauncherLog_1.LauncherLog.Error("触发HotFix阶段Sdk登录回调时，SdkLoginPromiseResolve为空")
};
HotFixManager.TVg = 0;
HotFixManager.bVg = void 0;
HotFixManager.L9c = 0;
HotFixManager.DownLoadViewChosePromise = void 0;
HotFixManager.DownLoadViewChoseDoneCallBack = void 0;
HotFixManager.FreeSpaceCheckPromise = void 0;
HotFixManager.FreeSpaceCheckDoneCallBack = void 0;
HotFixManager.DownLoadType = 1;
HotFixManager.ResDownLoadType = 1;
HotFixManager.NeedDownLoadByte = 0;
//# sourceMappingURL=HotFixManager.js.map
