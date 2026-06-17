"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HotFixManager = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    LauncherConfigLib_1 = require("../../Define/LauncherConfigLib"),
    LauncherSdk_1 = require("../../HotPatchKuroSdk/LauncherSdk"),
    HotPatchLogReport_1 = require("../../HotPatchLogReport"),
    LauncherHttp_1 = require("../../LauncherHttp"),
    LauncherNoticeUtils_1 = require("../../Notice/LauncherNoticeUtils"),
    Platform_1 = require("../../Platform/Platform"),
    PlatformSdkManagerNew_1 = require("../../Platform/PlatformSdk/PlatformSdkManagerNew"),
    LauncherServer_1 = require("../../Server/LauncherServer"),
    AppUtil_1 = require("../../Update/AppUtil"),
    ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LauncherSerialize_1 = require("../../Util/LauncherSerialize"),
    SdkProtocolView_1 = require("../SdkView/SdkProtocolView"),
    HotFixSubPackageDefine_1 = require("./HotFixSubPackageDefine"),
    HotFixUiView_1 = require("./HotFixUiView"),
    GB_BYTES = 1024 ** 3,
    MB_BYTES = 1048576,
    LOGINURL_TIMEOUT = 3,
    LOGIN_BUTTON_SHOW_TIME = 30,
    LOGIN_SUCCESS = 1,
    HOTFIX_LOGIN = "hot_fix_login";
class HotFixManager {
    constructor() {
        this.cyr = !1, this.IVg = !1, this.RefreshViewLoginStateBeforeLogin = () => {
            this.IVg = !1, this.WaitFrame(LOGIN_BUTTON_SHOW_TIME)
                .then(() => {
                    this.IVg || (this.dyr.SetProgressActive(!1), this.dyr.RefreshLoginStateBeforeLogin())
                })
        }, this.RefreshViewLoginStateOnLoginSuccess = () => {
            this.IVg = !0, this.dyr.RefreshLoginStateOnLoginSuccess()
        }, this.myr = () => {
            this.dyr.SetConfirmationItemActive(!1)
        }
    }
    SetNetworkType(t) {
        this.Cyr = t
    }
    GetNetworkType() {
        return this.Cyr
    }
    async Init(t) {
        this.dyr = new HotFixUiView_1.HotFixUiView, await this.dyr.InitAsync(t), this.dyr.SetLoginInButtonActive(!
            1), this.dyr.SetMaskButtonCallBack(() => {
                this.cyr ? this.dyr.SetConfirmationItemActive(!0) : this.dyr?.GetLoginButtonActive() && (
                    LauncherLog_1.LauncherLog.Info("HotFixView-MaskButtonCallBack"), this.dyr
                    ?.OnBtnLoginClick())
            }), HotFixManager.TVg = 0, HotFixManager.wDf = this
    }
    static async SdkLogin(e, i = !1) {
        return UE.KuroVariableFunctionLibrary.HasStringValue("back_to_game") ? (LauncherLog_1.LauncherLog.Info(
            "HotFixManager-needBackToGame为True，不执行热更登录"), Promise.resolve()) : (LauncherLog_1.LauncherLog.Info(
            "HotFixManager-SdkLogin"), this.GetHotFixSdkLoginState() && (LauncherSdk_1.LauncherSdk.Get()
            .Logout(), this.SaveHotFixSdkLoginState(!1)), new Promise(t => {
            !(0, LauncherSdk_1.canUseSdk)() || Platform_1.Platform.IsCloudGame() ? (LauncherLog_1
                .LauncherLog.Info("HotFix阶段-SDK登录-SDK未开启-或者云游戏"), t()) : (LauncherLog_1.LauncherLog
                .Info("尝试HotFix阶段进行Sdk登录"), this.RDf = e, i || (this.FTf = t), LauncherSdk_1
                .LauncherSdk.Get()
                .Login(this.RefreshLoginStateOnLogin))
        }))
    }
    static get LoginData() {
        return this.rFf
    }
    static SaveHotFixSdkLoginState(t) {
        UE.KuroVariableFunctionLibrary.HasBoolValue(HOTFIX_LOGIN) && UE.KuroVariableFunctionLibrary.RemoveBoolValue(
            HOTFIX_LOGIN), UE.KuroVariableFunctionLibrary.SetBoolValue(HOTFIX_LOGIN, t)
    }
    static GetHotFixSdkLoginState() {
        var t;
        return !!UE.KuroVariableFunctionLibrary.HasBoolValue(HOTFIX_LOGIN) && (t = (0, puerts_1.$ref)(!1), UE
            .KuroVariableFunctionLibrary.GetBoolValue(HOTFIX_LOGIN, t), (0, puerts_1.$unref)(t))
    }
    static iFf() {
        this.rFf ? LauncherServer_1.LauncherServer.RequestSuggestServerData(this.rFf.Uid, this.rFf.UserName, this
            .rFf.Token, t => {
                LauncherLog_1.LauncherLog.Info("HotFix阶段获取推荐服务器", ["result", t.name]), this.bVg = t, this.L9c =
                    0, this.RVg()
            }) : (LauncherLog_1.LauncherLog.Error("HotFix阶段RequestSuggestServerData失败，没有登录数据"), this
            .LaunchSubPackageHttpData = void 0, this.FTf())
    }
    static RVg() {
        var t;
        this.TVg++, LauncherLog_1.LauncherLog.Info("HotFix阶段GetLoginSubPackageDownLoadHttpData", [
            "GetLoginSubPackageDownLoadHttpDataTimes", this.TVg
        ]), 3 < this.TVg ? (LauncherLog_1.LauncherLog.Info(
                "HotFix阶段GetLoginSubPackageDownLoadHttp，请求Http次数过多,直接全量下载"), this.LaunchSubPackageHttpData =
            void 0, this.FTf()) : this.bVg ? !this.bVg.LoginUrl || this.L9c >= this.bVg.LoginUrl.length ? (
            LauncherLog_1.LauncherLog.Info("HotFix阶段GetLoginSubPackageDownLoadHttp，备用LoginUrl不足,直接全量下载"), this
            .FTf()) : (this.LaunchSdkLoginServerIp = this.bVg.LoginUrl[this.L9c], this.LaunchSdkLoginServerIp &&
            "" !== this.LaunchSdkLoginServerIp ? (LauncherServer_1.LauncherServer.SaveLoginRegion(this.rFf.Uid,
                    this.bVg.Region), t = this.BuildSubPackageHttp(this.rFf.Uid, this.rFf.UserName, this.rFf
                    .Token), LauncherLog_1.LauncherLog.Debug("HotFix阶段获取分包Http", ["http", t]),
                HotPatchLogReport_1.HotPatchLogReport.ReportLoginProcessLink(LauncherSdk_1.LauncherSdk.Get()
                    .LauncherTraceId, this.rFf.Uid, this.rFf.UserName, "start_hotfix_login_http", 0),
                LauncherHttp_1.LauncherHttp.GetAsync(t, void 0, LOGINURL_TIMEOUT)
                .then(t => {
                    var e;
                    LauncherHttp_1.LauncherHttp.IsConnectionInvalid(t) ? (this.LDf(!1), LauncherLog_1
                        .LauncherLog.Error("HotFix阶段获取分包Http-连接服务器失败"), HotPatchLogReport_1
                        .HotPatchLogReport.ReportLoginProcessLink(LauncherSdk_1.LauncherSdk.Get()
                            .LauncherTraceId, this.rFf.Uid, this.rFf.UserName,
                            "serverFail_hotfix_login_http", t.Code)) : (e = LauncherSerialize_1
                        .LauncherJson.Parse(t.Data)) ? 0 < e.code ? (this.LDf(!1), LauncherLog_1
                        .LauncherLog.Error("HotFix阶段获取分包Http-Result异常"), HotPatchLogReport_1
                        .HotPatchLogReport.ReportLoginProcessLink(LauncherSdk_1.LauncherSdk.Get()
                            .LauncherTraceId, this.rFf.Uid, this.rFf.UserName,
                            "failCode_hotfix_login_http", t.Code)) : (this.LaunchSubPackageHttpData =
                        new HotFixSubPackageDefine_1.SubPackageHttpData, this.LaunchSubPackageHttpData
                        .UserId = e.userId, this.LaunchSubPackageHttpData.Sex = e.sex, this
                        .LaunchSubPackageHttpData.NeedConfirmQuestIdSet = e.needConfirmQuestIdSet, this
                        .LaunchSubPackageHttpData.FinishQuestIdSet = e.finishQuestIdSet, this
                        .LaunchSubPackageHttpData.CurrentBlockIdSet = e.currentBlockIdSet, this
                        .LaunchSubPackageHttpData.Positions = e.positions, this.LaunchSubPackageHttpData
                        .Mp4FinishQuestFlag = e.mp4FinishQuestFlag, LauncherLog_1.LauncherLog.Info(
                            "HotFix阶段获取分包Http-成功", ["LaunchSubPackageHttpData", this
                                .LaunchSubPackageHttpData
                            ]), HotPatchLogReport_1.HotPatchLogReport.ReportLoginProcessLink(
                            LauncherSdk_1.LauncherSdk.Get()
                            .LauncherTraceId, this.rFf.Uid, this.rFf.UserName,
                            "success_hotfix_login_http", t.Code), this.LDf(!0)) : (this.LDf(!1),
                        LauncherLog_1.LauncherLog.Error("HotFix阶段获取分包Http-反序列化失败"), HotPatchLogReport_1
                        .HotPatchLogReport.ReportLoginProcessLink(LauncherSdk_1.LauncherSdk.Get()
                            .LauncherTraceId, this.rFf.Uid, this.rFf.UserName,
                            "jsonFail_hotfix_login_http", t.Code))
                })) : (this.LDf(!1), LauncherLog_1.LauncherLog.Error("HotFix阶段获取推荐服务器Ip失败"))) : (LauncherLog_1
            .LauncherLog.Error("HotFix阶段获取推荐服务器数据为空"), this.FTf())
    }
    static LDf(t) {
        t ? (LauncherLog_1.LauncherLog.Info("HotFix阶段登录-等待Promise结束", ["Resolve", this.FTf]), this.FTf()) : this.wDf
            ?.ShowDialog(!0, "HotFixTipsTitle", "SubPackageHttp_Fail_Content", "SubPackageHttp_Fail_ButtonText_0",
                "SubPackageHttp_Fail_ButtonText_1", void 0)
            .then(t => {
                t ? (LauncherLog_1.LauncherLog.Info("HotFix阶段获取分包资源Http失败，尝试重新获取HTTP"), this.L9c++, this
                .RVg()) : (LauncherLog_1.LauncherLog.Info("HotFix阶段获取分包资源Http失败，直接全量下载"), this
                        .LaunchSubPackageHttpData = void 0, this.FTf())
            })
    }
    static BuildSubPackageHttp(t, e, i) {
        var a = this.GetServerPort(),
            o = this.LaunchSdkLoginServerIp,
            r = encodeURIComponent(e),
            s = UE.KuroStaticLibrary.HashStringWithSHA1(i),
            e = (LauncherLog_1.LauncherLog.Info("BuildSubPackageHttp", ["uId", t], ["userName", e], ["token", s]),
                UE.KuroSDKManager.GetBasicInfo()
                ?.DeviceId);
        return (o.startsWith("http") ? o : `http://${o}:` + a) +
            `/api/getResourcePackageInfo?loginType=1&userId=${t}&userName=${r}&token=${i}&deviceId=${e}&loginTraceId=` +
            LauncherSdk_1.LauncherSdk.Get()
            .LauncherTraceId
    }
    static GetServerPort() {
        var t = "5500",
            e = UE.KismetSystemLibrary.GetCommandLine()
            .split(" "),
            i = e.indexOf("-LocalGameServerStartPort");
        return -1 === i || i + 1 >= e.length || (e = parseInt(e[i + 1], 10), isNaN(e)) ? t : (e + 1)
            .toString()
    }
    async CloseHotFix() {
        await this.dyr.Hide(), this.dyr.Destroy()
    }
    Destroy() {
        this.dyr.Destroy(), this.dyr = void 0
    }
    async ShowInfo(t, e, ...i) {
        this.gyr(), this.dyr.SetProgressLeftActive(!0), this.dyr.SetProgressRightActive(!1), e && 0 < e.length &&
            this.dyr.SetProgressLeftTips(e, ...i), t ? this.dyr.UpdateProgressRate(0) : this.dyr.SetProgressActive(!
                1), await this.WaitFrame()
    }
    async UpdateProgress(t, e, i, ...a) {
        this.dyr.SetProgressLeftTips(i, ...a), this.dyr.SetProgressActive(!0), this.dyr.UpdateProgressRate(e), (t ||
            1 <= e) && await this.WaitFrame()
    }
    async UpdatePatchDownProgress(t, e, i, a, o, r) {
        this.dyr.SetProgressText("PatchDownload", o, r), this.dyr.SetPatchText("PatchDownID", i), this.dyr
            .SetSpeedText("PatchDownSpeed", a), this.dyr.SetProgressActive(!0), this.dyr.UpdateProgressRate(e), (
                t || 1 <= e) && await this.WaitFrame()
    }
    ShowToolView() {
        LauncherLog_1.LauncherLog.Info("SetToolWindowActive", ["value", !0], ["this.HotFixView", this.dyr]), this
            .dyr.SetToolWindowActive(!0)
    }
    SetDownLoadActive(t) {
        this.dyr.SetDownLoadActive(t)
    }
    SetFreeSpaceTipsPopActive(t) {
        this.dyr.SetFreeSpaceTipsPopActive(t)
    }
    async ShowDialog(e, i, a, o, r, s, ...h) {
        var t;
        if (LauncherNoticeUtils_1.LauncherNoticeUtils.CloseNotice(a), UE.KuroVariableFunctionLibrary.HasStringValue(
                "back_to_game") && (UE.KuroAudioStatics.SetState("reconnect_auto_login", "not_in_auto_login"), UE
                .KuroVariableFunctionLibrary.RemoveStringValue("back_to_game"), t = (0, puerts_1.$ref)(void 0), UE
                .KuroVariableFunctionLibrary.GetObject("loading_widget", t)) && (UE.KuroVariableFunctionLibrary
                .RemoveObject("loading_widget"), (t = (0, puerts_1.$unref)(t))
                ?.IsValid()) && t.RemoveFromParent(), Platform_1.Platform.IsCloudGameRunningHotPatch())
        return "HotFixRestartToCompleteHotFix" === a ? AppUtil_1.AppUtil.QuitGameOnPatchSuccess(a) : AppUtil_1
            .AppUtil.QuitGame(a), !0;
        if (this.cyr) throw new Error("已经有对话框，处理打开状态了，不能有新的对话框覆盖之前的。");
        try {
            var n = new HotPatchLogReport_1.HotPatchLog,
                c = (n.s_step_id = "start_hotpatch_dialog", {
                    content: a,
                    args: h
                });
            n.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(c), HotPatchLogReport_1.HotPatchLogReport
                .Report(n), this.cyr = !0, this.dyr.SetRepairButtonEnable(!0);
            let t = !1;
            this.dyr.SetConfirmationTitle(i), this.dyr.SetConfirmationContent(a, ...h), this.dyr
                .SetConfirmationCloseButtonActive(!0), e ? Platform_1.Platform.IsXboxPlatform() ? "HotFixQuit" ===
                o && (this.dyr.SetConfirmationMiddleButtonText(r), t = await this.pyr(!0)) : (this.dyr
                    .SetConfirmationLeftButtonText(o), this.dyr.SetConfirmationRightButtonText(r), t = await this
                    .fyr(!0)) : (this.dyr.SetConfirmationMiddleButtonText(s), t = await this.pyr(!0)), await this
                .WaitFrame(), this.cyr = !1, this.dyr.SetRepairButtonEnable(!1);
            var _ = new HotPatchLogReport_1.HotPatchLog,
                u = (_.s_step_id = "end_hotpatch_dialog", {
                    success: !0,
                    info: {
                        content: a,
                        args: h,
                        selectRet: t
                    }
                });
            return _.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(u), HotPatchLogReport_1
                .HotPatchLogReport.Report(_), t
        } catch (t) {
            throw this.cyr = !1, t
        }
    }
    ShowNoticeWindow(t) {
        LauncherNoticeUtils_1.LauncherNoticeUtils.OpenNotice(t)
    }
    static ShowNoticeWindowByUser() {
        LauncherNoticeUtils_1.LauncherNoticeUtils.OpenNoticeByUser()
    }
    async vyr() {
        return new Promise(t => {
            this.dyr.SetNextFrameCallback(() => {
                t()
            }, 0)
        })
    }
    async WaitFrame(e = 1) {
        if (!(e <= 0))
            for (let t = 0; t < e; t++) await this.vyr()
    }
    gyr() {
        this.dyr.SetContainerItemActive(!0), this.dyr.SetConfirmationItemActive(!1)
    }
    async fyr(e) {
        return this.dyr.SetConfirmationLeftButtonActive(!0), this.dyr.SetConfirmationRightButtonActive(!0), this.dyr
            .SetConfirmationMiddleButtonActive(!1), this.dyr.SetConfirmationItemActive(!0), new Promise(t => {
                this.dyr.SetConfirmationLeftButtonCallBack(() => {
                    this.myr(), t(!1)
                }), this.dyr.SetConfirmationRightButtonCallBack(() => {
                    this.myr(), t(!0)
                }), e && this.dyr.SetConfirmationCloseButtonCallBack(() => {
                    this.myr(), this.ShowInfo(!1, "DownloadContinue")
                })
            })
    }
    async pyr(e) {
        return this.dyr.SetConfirmationLeftButtonActive(!1), this.dyr.SetConfirmationRightButtonActive(!1), this.dyr
            .SetConfirmationMiddleButtonActive(!0), this.dyr.SetConfirmationItemActive(!0), new Promise(t => {
                this.dyr.SetConfirmationMiddleButtonCallBack(() => {
                    this.myr(), t(!0)
                }), e && this.dyr.SetConfirmationCloseButtonCallBack(() => {
                    this.myr(), this.ShowInfo(!1, "DownloadContinue")
                })
            })
    }
    async ShowPrivacyProtocolView() {
        return PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .NeedPrivacyProtocol() ? PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            .GetPrivacyAgreeState() ? (LauncherLog_1.LauncherLog.Info(
                "PlatformSdkManagerNew.GetPlatformSdk().GetPrivacyAgreeState() true"), !0) : new Promise(t => {
                var e = SdkProtocolView_1.SdkProtocolViewData.CreateViewData(() => {
                    LauncherLog_1.LauncherLog.Info("Sdk同意协议"), this.dyr?.SetProtocolViewViewState(!1),
                        PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                        .SavePrivacyAgreeState(!0), t(!0)
                }, () => {
                    LauncherLog_1.LauncherLog.Info("Sdk拒绝协议"), this.dyr?.SetProtocolViewViewState(!1),
                        PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                        .SavePrivacyAgreeState(!1), t(!1)
                });
                this.dyr?.ShowProtocolView(e)
            }) : (LauncherLog_1.LauncherLog.Info(
                "PlatformSdkManagerNew.GetPlatformSdk().NeedPrivacyProtocol() false"), !0)
    }
    static SetLocalText(t, i, ...a) {
        i = LauncherConfigLib_1.LauncherConfigLib.GetHotPatchText(i);
        if (void 0 === i) t.SetText("");
        else {
            let e = i;
            if (a)
                for (let t = 0; t < a.length; t++) {
                    var o = a[t],
                        r = `{${t}}`;
                    e = e.split(r)
                        .join(o)
                }
            t.SetText(e)
        }
    }
    TryShowNoticeBtn() {
        var t = LauncherNoticeUtils_1.LauncherNoticeUtils.CheckGrayBoxHit();
        this.dyr?.SetNoticeBtnActive(t)
    }
    static ByteConverter(t) {
        return t < 0 ? "<0.01MB" : (t = Number(t), (t = +GB_BYTES <= t ? {
                Value: t / GB_BYTES,
                Unit: "GB"
            } : {
                Value: t / MB_BYTES,
                Unit: "MB"
            })
            .Value.toFixed(2)
            .replace(/\.?0+$/, "") + " " + t.Unit)
    }
    static GetCanCleanSceneIdList() {
        if (!ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit()) return [];
        var t = [];
        const [e] = ResourceUpdateManager_1.ResourceDiffUpdaterManager.CheckCoreBlockAndVideo();
        for (const i of ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetDownLoadSubPackageTableAll() ?? [])
            2 !== i.Type || i.Area.some(t => e.has(t)) || t.push(i.Id);
        return t
    }
    static GetCanCleanVideoSpace() {
        var t = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetUnusedVideos();
        return ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetVideoResLocalSize(t)
    }
    static GetSubPackageSpace(t) {
        var t = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetDownLoadSubPackageTableById(t)
            ?.Area ?? [],
            e = new Set;
        for (const a of t) {
            var i = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetBlockPackName(a);
            i && e.add(i)
        }
        return ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetBlockResLocalSizeByPakNames(e)
    }
    static GetAllCanClearSpace() {
        var t = this.GetCanCleanSceneIdList();
        let e = BigInt(0);
        for (const i of t) e += HotFixManager.GetSubPackageSpace(i);
        t = HotFixManager.GetCanCleanVideoSpace();
        return e += t
    }
    static ClearSubPackage(t, e) {
        let i = e ? Number(this.GetCanCleanVideoSpace()) : 0;
        for (const h of t) i += Number(this.GetSubPackageSpace(h));
        var a = [],
            o = new Set;
        for (const n of t)
            for (const c of ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetDownLoadSubPackageTableById(n)
                    .Area) {
                var r = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetBlockPackName(c);
                r && (o.add(r), (r = new HotPatchLogReport_1.MobileResCleanUpStateLogContentData)
                    .Type = 1, r.Id = c, a.push(r))
            }
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.DeleteBlocksByPakNames(o), e) {
            t = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetUnusedVideos();
            for (const _ of t) {
                var s = new HotPatchLogReport_1.MobileResCleanUpStateLogContentData;
                s.Type = 2, s.Id = _, a.push(s)
            }
            ResourceUpdateManager_1.ResourceDiffUpdaterManager.DeleteVideos(t)
        }
        new HotPatchLogReport_1.MobileResCleanUpStateLog(i, this.LoginData?.Uid ?? "", ResourceUpdateManager_1
                .ResourceDiffUpdaterManager.TraceId.toString(), a, 1)
            .Report(), new HotPatchLogReport_1.MobileResCleanUpFinishStateLog(this.LoginData?.Uid ?? "",
                ResourceUpdateManager_1.ResourceDiffUpdaterManager.TraceId.toString())
            .Report()
    }
}
exports.HotFixManager = HotFixManager, (_a = HotFixManager)
    .HandleAutoClear = !1, HotFixManager.wDf = void 0, HotFixManager.FTf = void 0, HotFixManager.RDf = void 0,
    HotFixManager.LaunchSdkLoginServerIp = "", HotFixManager.LaunchSubPackageHttpData = void 0, HotFixManager.rFf =
    void 0, HotFixManager.RefreshLoginStateOnLogin = t => {
        _a.FTf ? t.LoginCode >= LOGIN_SUCCESS ? (LauncherLog_1.LauncherLog.Info("HotFix阶段进行Sdk登录成功"), _a
                .SaveHotFixSdkLoginState(!0), _a.RDf?.(), _a.RDf = void 0, _a.rFf = t, ResourceUpdateManager_1
                .ResourceDiffUpdaterManager.IsGrayBoxHit() ? _a.iFf() : (LauncherLog_1.LauncherLog.Info(
                    "HotFix阶段进行Sdk登录成功后 - 分包灰度未命中"), _a.FTf?.())) : (LauncherLog_1.LauncherLog.Warn(
                "HotFix阶段进行Sdk登录失败 - 直接全量下载资源"), _a.LaunchSubPackageHttpData = void 0, _a.FTf?.()) : LauncherLog_1
            .LauncherLog.Error("触发HotFix阶段Sdk登录回调时，SdkLoginPromiseResolve为空")
    }, HotFixManager.TVg = 0, HotFixManager.bVg = void 0, HotFixManager.L9c = 0, HotFixManager
    .DownLoadViewChosePromise = void 0, HotFixManager.DownLoadViewChoseDoneCallBack = void 0, HotFixManager
    .FreeSpaceCheckPromise = void 0, HotFixManager.FreeSpaceCheckDoneCallBack = void 0, HotFixManager.DownLoadType = 1,
    HotFixManager.ResDownLoadType = 1, HotFixManager.NeedDownLoadByte = 0;
//# sourceMappingURL=HotFixManager.js.map
