"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HotPatch = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    AppLinks_1 = require("./AppLinks"),
    BaseConfigController_1 = require("./BaseConfig/BaseConfigController"),
    ResPackageInfo_1 = require("./DiffPatch/Data/ResPackageInfo"),
    AndroidDiffPatchProcedure_1 = require("./DiffPatch/Procedure/AndroidDiffPatchProcedure"),
    IosDiffPatchProcedure_1 = require("./DiffPatch/Procedure/IosDiffPatchProcedure"),
    OhtersDiffPatchProcedure_1 = require("./DiffPatch/Procedure/OhtersDiffPatchProcedure"),
    DiffUpdate_1 = require("./DiffPatch/Update/DiffUpdate"),
    UpdateEvent_1 = require("./DiffPatch/Update/UpdateEvent"),
    VideoResUpdate_1 = require("./DiffPatch/Update/VideoResUpdate"),
    UrlPrefixDownload_1 = require("./Download/UrlPrefixDownload"),
    HotPatchKuroSdk_1 = require("./HotPatchKuroSdk/HotPatchKuroSdk"),
    SdkReportData_1 = require("./HotPatchKuroSdk/SdkReportData"),
    HotPatchLogReport_1 = require("./HotPatchLogReport"),
    HotPatchPushSdk_1 = require("./HotPatchPushSdk/HotPatchPushSdk"),
    LauncherProcedure_1 = require("./LauncherProcedure"),
    LauncherLogUploadHelper_1 = require("./LogUpload/LauncherLogUploadHelper"),
    NetworkDefine_1 = require("./NetworkDefine"),
    PackageUpdateController_1 = require("./PackageUpdate/PackageUpdateController"),
    CloudGameManagerLauncher_1 = require("./Platform/CloudGameManagerLauncher"),
    Platform_1 = require("./Platform/Platform"),
    PlatformSdkConfig_1 = require("./Platform/PlatformSdk/PlatformSdkConfig"),
    PlatformSdkManagerNew_1 = require("./Platform/PlatformSdk/PlatformSdkManagerNew"),
    HotPatchInputManager_1 = require("./PlayerInput/HotPatchInputManager"),
    PreDownloadManager_1 = require("./PreDownload/PreDownloadManager"),
    RemoteConfig_1 = require("./RemoteConfig"),
    LauncherServer_1 = require("./Server/LauncherServer"),
    ThinkDataLaunchReporter_1 = require("./ThinkDataReport/ThinkDataLaunchReporter"),
    HotFixGameSettingManager_1 = require("./Ui/HotFix/HotFixGameSettingManager"),
    HotFixManager_1 = require("./Ui/HotFix/HotFixManager"),
    HotFixSceneManager_1 = require("./Ui/HotFix/HotFixSceneManager"),
    AppPathMisc_1 = require("./Update/AppPathMisc"),
    AppUtil_1 = require("./Update/AppUtil"),
    LanguageUpdateManager_1 = require("./Update/LanguageUpdateManager"),
    PakKeyUpdate_1 = require("./Update/PakKeyUpdate"),
    ResourceUpdateManager_1 = require("./Update/ResourceDiffUpdate/ResourceUpdateManager"),
    LauncherAudio_1 = require("./Util/LauncherAudio"),
    LauncherLog_1 = require("./Util/LauncherLog"),
    LauncherSerialize_1 = require("./Util/LauncherSerialize"),
    LauncherStorageLib_1 = require("./Util/LauncherStorageLib"),
    ProcedureUtil_1 = require("./Util/ProcedureUtil"),
    OHDiffPatchProcedure_1 = require("./DiffPatch/Procedure/OHDiffPatchProcedure");
class HotPatch {
    static Start(e, t) {
        UE.KuroRenderingRuntimeBPPluginBPLibrary.SetSceneRenderingState(e, !0), UE.KismetSystemLibrary
            .ExecuteConsoleCommand(e, "r.fog 1");
        var a = UE.KuroLauncherLibrary.GetAppVersion(),
            a = UE.KuroLauncherLibrary.GameSavedDir() + `Resources/${a}/Mount/MountLauncher.txt`;
        let o = "";
        var r = (0, puerts_1.$ref)(void 0),
            a = (LauncherLog_1.LauncherLog.Info("manifest path", ["path", a]), UE.BlueprintPathsLibrary.FileExists(
                a) && UE.KuroStaticLibrary.LoadFileToString(r, a) && (LauncherLog_1.LauncherLog.Info(
                    "取到launcher挂载清单的值"), o = (o = (0, puerts_1.$unref)(r))
                .split("::Del::")[0] || ""), LauncherStorageLib_1.LauncherStorageLib.GetDeviceSavedString(
                "__kr_blvr__", "")),
            r = a !== o,
            a = (LauncherLog_1.LauncherLog.Info("修复launcher而重启", ["kr_br", r], ["cur", o], ["blvr", a]),
                new HotPatchLogReport_1.HotPatchLog),
            c = (a.s_step_id = "fix_launcher_restart_tiwce", {
                kr_br: r
            });
        a.s_step_result = JSON.stringify(c), HotPatchLogReport_1.HotPatchLogReport.Report(a), r ? (
            LauncherStorageLib_1.LauncherStorageLib.SetDeviceSavedString("__kr_blvr__", o), LauncherLog_1
            .LauncherLog.Info("热更器因 kr_br 重启"), LauncherProcedure_1.LauncherProcedure.Destroy(), UE
            .KuroSqliteLibrary.CloseAllConnections(), UE.KuroRenderingRuntimeBPPluginBPLibrary
            .SetSceneRenderingState(e, !1), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "r.fog 0"), UE
            .KuroLauncherLibrary.ReloadShaderLibrary(), UE.GameplayStatics.OpenLevel(e, new UE.FName(
                "/Game/Aki/Map/Launch/Bootstrap"))) : (HotPatch.RSr = e, HotPatch.USr = t, LauncherLog_1
            .LauncherLog.Info("初始化Push"), HotPatchPushSdk_1.HotPatchPushSdk.StartPush(), LauncherLog_1
            .LauncherLog.Info("结束Push"), HotPatchKuroSdk_1.HotPatchKuroSdk.Init(), LauncherAudio_1.LauncherAudio
            .Init(), HotPatchLogReport_1.HotPatchLoginReport.Report(HotPatchLogReport_1.HotPatchLoginReport
                .CreateHotPatchLog("device_startup", "success")), HotPatch.HotFixSceneManager.SetupScene(e),
            HotPatch.KSa.ApplyGameSettings(), LauncherLog_1.LauncherLog.Info("播放启动进入镜头(睁开眼睛)"), Platform_1
            .Platform.IsCloudGame() && (LauncherLog_1.LauncherLog.Info("CloudGame HotPatchEnterGame"), UE
                .KuroCloudGameWrapper.SendDataToPipeBinary("HotPatchEnterGame")), HotPatch.HotFixSceneManager
            .PlayStartLaunchSeq(), HotPatch.HotFixSceneManager.PlayBlackSeq(() => {
                HotPatch.ProcessLineDiff(e)
                    .catch(e => {
                        LauncherLog_1.LauncherLog.ErrorWithStack(e.message, e)
                    })
            }))
    }
    static StartLogin() {
        HotPatch.USr.MountGamePak(), LauncherLog_1.LauncherLog.Info(
            "Game Pak mounted, preloading Blueprint Types."), UE.KuroLauncherLibrary.ReloadShaderLibrary(), UE
            .KuroLauncherLibrary.PreloadRequiredBp(), UE.KuroStaticLibrary.IsEditor(HotPatch.USr) || UE
            .KismetSystemLibrary.ExecuteConsoleCommand(HotPatch.USr.GetWorld(), "DisableAllScreenMessages"), UE
            .Actor.SetKuroNetMode(1), LauncherLog_1.LauncherLog.Info(
                "Launch success, ready to call main. Byebye launcher."), BaseConfigController_1.BaseConfigController
            .LoadConfigVersion(), BaseConfigController_1.BaseConfigController.LoadPatchBuildInfo(!0), UE
            .WwiseExternalSourceStatics.InitExternalSourceConfigs(), UE.PuertsBlueprintLibrary
            .SetEnableBlueprintBind(!0), require("../Game/Main")
    }
    static PSr(e, t) {
        UE.KismetSystemLibrary.ControlScreensaver(!0), HotPatch.State = 3, LauncherLog_1.LauncherLog.Info("热更完成"),
            HotPatch.HotFixSceneManager.Destroy(), e && t instanceof OHDiffPatchProcedure_1
            .OpenHarmonyDiffPatchProcedure && t.CleanupPresetResources(), Platform_1.Platform
            .IsCloudGameRunningHotPatch() ? AppUtil_1.AppUtil.QuitGameOnPatchSuccess("HotPatchFinish") : HotPatch
            .StartLogin()
    }
    static async ProcessLineDiff(e) {
        UE.KismetSystemLibrary.ControlScreensaver(!1), LauncherLog_1.LauncherLog.Info("热更开始"), HotPatch.State = 1;
        var o = UE.KuroLauncherLibrary.NeedHotPatch();
        LauncherLog_1.LauncherLog.Info("包的构建类型是否需要执行热更流程", ["needHotPatch", o]);
        const r = new HotFixManager_1.HotFixManager;
        await r.Init(e), UE.GameplayStatics.GetPlayerController(e, 0)
            .bShowMouseCursor = !0;
        let t = void 0;
        t = Platform_1.Platform.IsPs5Platform() ? async (e, t) => (await r.ShowDialog(!1, "HotFixTipsTitle",
            "GetRemoteConfigFailed", void 0, void 0, "HotFixRetry"), t()): async (e, t) => {
            return await r.ShowDialog(!0, "HotFixTipsTitle", "GetRemoteConfigFailed", "HotFixQuit",
                "HotFixRetry", void 0) ? t() : (AppUtil_1.AppUtil.QuitGame("ProcessLine"), await r
                .WaitFrame(), {
                    Success: !0
                })
        };
        const a = async () => {
            return {
                Success: await BaseConfigController_1.BaseConfigController.RequestBaseData(r)
            }
        };
        if (await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(a, t), PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.IfNeedPlatformSdkConfig) {
            const a = async () => {
                return {
                    Success: await PlatformSdkConfig_1.PlatformSdkConfig.RequestBaseData(r)
                }
            };
            await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(a, t)
        }
        let c = PlatformSdkManagerNew_1.PlatformSdkManagerNew.Initialize(e);
        if (!c) {
            var i = async () => r.ShowDialog(!1, "HotFixTipsTitle", "SdkInitializeFail", void 0, void 0,
                "HotFixQuit");
            if (!Platform_1.Platform.IsPs5Platform()) return void(await i() && AppUtil_1.AppUtil.QuitGame(
                "ProcessLine"));
            for (; !c;) await i(), await HotPatchInputManager_1.HotPatchInputManager.WaitAnyKeyPress(),
                PlatformSdkManagerNew_1.PlatformSdkManagerNew.UnInitialize(), c = PlatformSdkManagerNew_1
                .PlatformSdkManagerNew.Initialize(e)
        }
        let _ = await r.ShowPrivacyProtocolView();
        if (!_) {
            if (!Platform_1.Platform.IsPs5Platform()) return void AppUtil_1.AppUtil.QuitGame("ProcessLine");
            for (; !_;) await HotPatchInputManager_1.HotPatchInputManager.WaitAnyKeyPress(), _ = await r
                .ShowPrivacyProtocolView()
        }
        ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.InitializeInstance(), LauncherLogUploadHelper_1
            .LauncherLogUploadHelper.InitLogUpload(), AppLinks_1.AppLinks.Init(), LauncherAudio_1.LauncherAudio
            .InitIosAuditPackage();
        var n = cpp_1.KuroApplication.IniPlatformNameIncludeEditor(),
            p = (HotPatchLogReport_1.HotPatchLogReport.ReportLogin(HotPatchLogReport_1.LoginLogEventDefine.Update,
                "update_start"), new HotPatchLogReport_1.HotPatchLog),
            p = (p.s_step_id = "start_hot_patch", HotPatchLogReport_1.HotPatchLogReport.Report(p),
                new HotPatchLogReport_1.HotPatchLog),
            h = {
                success: !0
            },
            u = (p.s_step_id = "end_hot_patch", new HotPatchLogReport_1.HotPatchLog),
            P = UE.KuroVariableFunctionLibrary.HasStringValue("back_to_game"),
            d = (u.s_step_id = "need_hot_patch_logic", {
                success: !0
            });
        if (d.info = {
                NeedHotPatch: o,
                NeedBackToGame: P
            }, !o) {
            d.success = !1, u.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(d), HotPatchLogReport_1
                .HotPatchLogReport.Report(u), h.info = d.info, p.s_step_result = LauncherSerialize_1.LauncherJson
                .Stringify(h), HotPatchLogReport_1.HotPatchLogReport.Report(p), LauncherLog_1.LauncherLog.Info(
                    "应用配置了不需要执行热更流程，直接进入游戏", ["NeedHotPatch", o]), LanguageUpdateManager_1.LanguageUpdateManager
                .Init(HotPatch.RSr);
            const g = await HotPatch.rga(n, r, !0);
            return g ? (await HotPatch.wSr(r), await HotPatch.BSr(r), r.Destroy(), void HotPatch.PSr(!1)) : void 0
        }
        u.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(d), HotPatchLogReport_1.HotPatchLogReport
            .Report(u);
        o = UE.KuroLauncherLibrary.IsSeparateVideo();
        let s = void 0;
        s = new("Android" === n ? AndroidDiffPatchProcedure_1.AndroidDiffPatchProcedure : "OpenHarmony" === n ?
                OHDiffPatchProcedure_1.OpenHarmonyDiffPatchProcedure : "IOS" === n ? IosDiffPatchProcedure_1
                .IosDiffPatchProcedure : OhtersDiffPatchProcedure_1.OthersDiffPatchProcedure)(HotPatch.xSr, r),
            VideoResUpdate_1.VideoResUpdate.Init(HotPatch.xSr, o, !UE.KuroStaticLibrary.DirectoryExists(HotPatch.xSr
                .GetPatchSaveDir())), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1
                .HotPatchReportData.CreateData(1, new Map([
                    ["eventParams", "update_start"]
                ])));
        d = new HotPatchLogReport_1.HotPatchLog;
        if (d.s_step_id = "launcher_hp_pre_start", HotPatchLogReport_1.HotPatchLogReport.Report(d),
            HotPatchLogReport_1.HotPatchLoginReport.Report(HotPatchLogReport_1.HotPatchLoginReport
                .CreateHotPatchLog("update_start", "success")), await s.Start()) {
            HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(2, new Map([
                ["eventParams", "update_start"]
            ]))), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(1,
                new Map([
                    ["eventParams", "update_remote"]
                ]))), HotPatch.State = 2;
            u = new HotPatchLogReport_1.HotPatchLog;
            if (u.s_step_id = "launcher_hp_get_remote_ver_config", HotPatchLogReport_1.HotPatchLogReport.Report(u),
                await s.GetRemoteVersionConfig()) {
                HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(2,
                    new Map([
                        ["eventParams", "update_remote"]
                    ]))), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData
                    .CreateData(1, new Map([
                        ["eventParams", "check_app_version"]
                    ])));
                o = new HotPatchLogReport_1.HotPatchLog, d = (o.s_step_id = "check_app_version", await s
                    .IsAppVersionChange());
                if (d) {
                    LauncherLog_1.LauncherLog.Info("需要更新app", ["CurAppVer", UE.KuroLauncherLibrary.GetAppVersion()],
                        ["LatestAppVer", RemoteConfig_1.RemoteInfo.NewConfig.PackageVersion]);
                    const L = {
                        NeedUpdateApp: !0
                    };
                    o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(L), HotPatchLogReport_1
                        .HotPatchLogReport.Report(o), HotPatchLogReport_1.HotPatchLogReport.ReportLogin(
                            HotPatchLogReport_1.LoginLogEventDefine.Update, "update_failed"), h.success = !1, h
                        .info = "app need update", p.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(h),
                        HotPatchLogReport_1.HotPatchLogReport.Report(p), HotPatchKuroSdk_1.HotPatchKuroSdk
                        .ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(3, new Map([
                            ["eventParams", "check_app_version_failed"]
                        ]))), await PackageUpdateController_1.PackageUpdateController.TryOpenPackageUpdateTipsView(
                            r), void await r.WaitFrame()
                } else {
                    const L = {
                        NeedUpdateApp: !1
                    };
                    o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(L), HotPatchKuroSdk_1
                        .HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(2, new Map([
                            ["eventParams", "check_app_version"]
                        ])));
                    o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify({
                            NeedUpdateApp: !1
                        }), HotPatchLogReport_1.HotPatchLogReport.Report(o), HotPatchKuroSdk_1.HotPatchKuroSdk
                        .ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(4, new Map([
                            ["eventParams", "update_launcher"]
                        ]))), ResPackageInfo_1.ResPackageInfo.Init(HotPatch.xSr), LanguageUpdateManager_1
                        .LanguageUpdateManager.Init(HotPatch.RSr), ResourceUpdateManager_1
                        .ResourceDiffUpdaterManager.Init(), PakKeyUpdate_1.PakKeyUpdate.Init(this.xSr);
                    u = BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTip(), d =
                        BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip(), o = cpp_1
                        .KuroApplication.IniPlatformName();
                    if (LauncherLog_1.LauncherLog.Info("[iOS母包] [BackToGame] [ProcessLineDiff] 是否跳过热更", [
                            "needBackToGame", P
                        ], ["iosAuditFirstDownloadTip", u], ["iosAuditFirstDownloadTipWithSkip", d], [
                            "platformName", o
                        ]), P || d) r.Destroy(), HotPatch.PSr(!1);
                    else {
                        r.TryShowNoticeBtn();
                        var u = new HotPatchLogReport_1.HotPatchLog,
                            o = (u.s_step_id = "launcher_hp_update_launcher", HotPatchLogReport_1.HotPatchLogReport
                                .Report(u), new UrlPrefixDownload_1.UrlPrefixDownload),
                            P = new UpdateEvent_1.UpdateReportEvent("launcher"),
                            d = new UpdateEvent_1.UpdateUiEvent(r, "launcher"),
                            u = [ResPackageInfo_1.ResPackageInfo.LauncherInfo],
                            u = (ResPackageInfo_1.ResPackageInfo.AggregatedManifestInfo && u.push(ResPackageInfo_1
                                    .ResPackageInfo.AggregatedManifestInfo), new DiffUpdate_1.DiffUpdate(u, o, d,
                                P));
                        if (await s.UpdateResource(!1, u, !0)) {
                            o = new HotPatchLogReport_1.HotPatchLog, d = (o.s_step_id =
                                "launcher_hp_mount_launcher", HotPatchLogReport_1.HotPatchLogReport.Report(o),
                                HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData
                                    .CreateData(5, new Map([
                                        ["eventParams", "update_launcher"]
                                    ]))), new HotPatchLogReport_1.HotPatchLog), P = (d.s_step_id =
                                "launcher_hp_wether_reboot_launcher", HotPatchLogReport_1.HotPatchLogReport
                                .Report(d), u.NeedReboot());
                            if (P) u.MountFiles(), (o = new HotPatchLogReport_1.HotPatchLog)
                                .s_step_id = "restart_launcher", HotPatchLogReport_1.HotPatchLogReport.Report(o), h
                                .success = !0, h.info = "restart launcher", p.s_step_result = LauncherSerialize_1
                                .LauncherJson.Stringify(h), HotPatchLogReport_1.HotPatchLogReport.Report(p),
                                LauncherLog_1.LauncherLog.Info("热更器有更新需要重启，开始重启热更器！"), HotFixSceneManager_1
                                .HotFixSceneManager.StopHotPatchBgm(), r.Destroy(), LauncherProcedure_1
                                .LauncherProcedure.Destroy(), UE.KuroSqliteLibrary.CloseAllConnections(), UE
                                .GameplayStatics.OpenLevel(HotPatch.RSr, new UE.FName(
                                    "/Game/Aki/Map/Launch/Bootstrap"));
                            else {
                                const g = await HotPatch.rga(n, r);
                                if (g) {
                                    d = new HotPatchLogReport_1.HotPatchLog, u = (d.s_step_id = "log_sdk_login",
                                            HotPatchLogReport_1.HotPatchLogReport.Report(d), r
                                            .RefreshViewLoginStateBeforeLogin(), LauncherServer_1.LauncherServer
                                            .PingAllRegion(), await HotFixManager_1.HotFixManager.SdkLogin(r
                                                .RefreshViewLoginStateOnLoginSuccess), LauncherLog_1.LauncherLog
                                            .Info("HotFix阶段-完成登录"), HotFixManager_1.HotFixManager.LoginData ?
                                            HotPatchLogReport_1.HotPatchLoginReport.Report(HotPatchLogReport_1
                                                .HotPatchLoginReport.CreateHotPatchLog("pre_login_initial",
                                                    "success", "pre_login_initial", HotFixManager_1.HotFixManager
                                                    .LoginData.Uid)) : HotPatchLogReport_1.HotPatchLoginReport
                                            .Report(HotPatchLogReport_1.HotPatchLoginReport.CreateHotPatchLog(
                                                "pre_login_initial", "fail")), new HotPatchLogReport_1.HotPatchLog),
                                        o = (u.s_step_id = "launcher_hp_pak_key_update", HotPatchLogReport_1
                                            .HotPatchLogReport.Report(u), await PakKeyUpdate_1.PakKeyUpdate
                                            .CheckPakKey(void 0, void 0), VideoResUpdate_1.VideoResUpdate
                                            .GetIsSeparateVideo() && await PakKeyUpdate_1.PakKeyUpdate
                                            .CheckVideoPakKey(void 0, void 0), new HotPatchLogReport_1.HotPatchLog),
                                        d = (o.s_step_id = "launcher_hp_update_resource", HotPatchLogReport_1
                                            .HotPatchLogReport.Report(o), new UrlPrefixDownload_1.UrlPrefixDownload
                                            ), u = new UpdateEvent_1.UpdateReportEvent("resource"), o =
                                        new UpdateEvent_1.UpdateUiEvent(r, "resource");
                                    VideoResUpdate_1.VideoResUpdate.SetUiEvent(o);
                                    let e = [ResPackageInfo_1.ResPackageInfo.ResourceInfo];
                                    var l = ResPackageInfo_1.ResPackageInfo.GetAllLanguageInfos();
                                    let t = !1;
                                    for (const H of l) H.SkipLangUpdateButMountFileModify() && (t = !0);
                                    e = e.concat(l);
                                    l = new DiffUpdate_1.DiffUpdate(e, d, o, u);
                                    if (l.AddSpaceNotEnoughHandler((e, t, a) => {
                                            ResourceUpdateManager_1.ResourceDiffUpdaterManager
                                                .ReportResDownloadDeviceStorageState(e, t, a)
                                        }), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1
                                            .HotPatchReportData.CreateData(4, new Map([
                                                ["eventParams", "update_voice"]
                                            ]))), s.RegistryExtraPack = async (e, t) => ResourceUpdateManager_1
                                            .ResourceDiffUpdaterManager.CheckOptionalPacks(e, t), d = await s
                                            .UpdateResource(!0, l, !1), ResourceUpdateManager_1
                                            .ResourceDiffUpdaterManager.ReportInitialResDownloadState(d), d) {
                                        HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1
                                            .HotPatchReportData.CreateData(5, new Map([
                                                ["eventParams", "update_voice"]
                                            ])));
                                        o = new HotPatchLogReport_1.HotPatchLog, u = (o.s_step_id =
                                            "launcher_hp_pre_complete", HotPatchLogReport_1.HotPatchLogReport
                                            .Report(o), HotFixManager_1.HotFixManager.LoginData ?
                                            HotPatchLogReport_1.HotPatchLoginReport.Report(HotPatchLogReport_1
                                                .HotPatchLoginReport.CreateHotPatchLog("update_finish",
                                                    "success", "update_finish", HotFixManager_1.HotFixManager
                                                    .LoginData.Uid)) : HotPatchLogReport_1.HotPatchLoginReport
                                            .Report(HotPatchLogReport_1.HotPatchLoginReport.CreateHotPatchLog(
                                                "update_finish", "success")), s.PreComplete(),
                                            new HotPatchLogReport_1.HotPatchLog), d = (u.s_step_id =
                                            "launcher_hp_wether_restart_app", HotPatchLogReport_1
                                            .HotPatchLogReport.Report(u), P = l.NeedReboot(), UE
                                            .KuroLauncherLibrary.IsStartupMountSuccess());
                                        if (P || t || !d) {
                                            o = new HotPatchLogReport_1.HotPatchLog;
                                            if (o.s_step_id = "need_restart_app_to_complete_update",
                                                HotPatchLogReport_1.HotPatchLogReport.Report(o), h.success = !0, h
                                                .info = "need restart app to complete update", p.s_step_result =
                                                LauncherSerialize_1.LauncherJson.Stringify(h), HotPatchLogReport_1
                                                .HotPatchLogReport.Report(p), CloudGameManagerLauncher_1
                                                .CloudGameManagerLauncher.IsPreLaunch) return void AppUtil_1.AppUtil
                                                .QuitGame("ProcessLine");
                                            let e = !1,
                                                t = ("Windows" === n && (d = "172" === (u = HotPatchKuroSdk_1
                                                            .HotPatchKuroSdk.GetChannelId()) || "170" === u ||
                                                        "205" === u, Platform_1.Platform.IsCloudGame() || d || (
                                                            e = !0)), P && l.IsHotFixOrNot() ?
                                                    "HotFixRestartToCompleteHotFix" : "HotFixRestartToRepairFiles"),
                                                a = "HotFixQuit";
                                            e && (t = "HotFixRestartToCompleteHotFix" === t ?
                                                "HotFixRestartToCompleteHotFixWin" :
                                                "HotFixRestartToRepairFilesWin", a = "ConfirmText"), void(
                                                await r.ShowDialog(!1, "HotFixTipsTitle", t, void 0, void 0,
                                                a) && ("Windows" === n ? (e && UE.KuroLauncherLibrary
                                                        .CreateRestartFile(), AppUtil_1.AppUtil.QuitGame(
                                                            "ProcessLine")) : "IOS" === n || "Mac" === n ?
                                                    AppUtil_1.AppUtil.QuitGame("ProcessLine") : UE
                                                    .KuroLauncherLibrary.RestartApplication(
                                                        '@echo off\nset /a "pid=%~1"\nset "exe_path=%~2"\n:waitloop\ntasklist | findstr /C:" %pid% " >nul\nif errorlevel 1 (\n\tgoto launch\n) else (\n\ttaskkill /pid %pid% /f >nul\n\ttimeout /t 1 /nobreak >nul\n\tgoto waitloop\n)\n:launch\nstart "" "%exe_path%"\nexit 0'
                                                        )))
                                        } else {
                                            HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1
                                                .HotPatchReportData.CreateData(4, new Map([
                                                    ["eventParams", "mount_pak"]
                                                ])));
                                            o = new HotPatchLogReport_1.HotPatchLog, u = (o.s_step_id =
                                                "launcher_hp_mount_resource", HotPatchLogReport_1
                                                .HotPatchLogReport.Report(o), l.MountFiles(), VideoResUpdate_1
                                                .VideoResUpdate.GetIsSeparateVideo() && VideoResUpdate_1
                                                .VideoResUpdate.MountPaks(), HotPatchKuroSdk_1.HotPatchKuroSdk
                                                .ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(5,
                                                    new Map([
                                                        ["eventParams", "mount_pak"]
                                                    ]))), new HotPatchLogReport_1.HotPatchLog), d = (u
                                                .s_step_id = "launcher_hp_procedure_complete",
                                                HotPatchLogReport_1.HotPatchLogReport.Report(u),
                                                HotPatchLogReport_1.HotPatchLoginReport.Report(
                                                    HotPatchLogReport_1.HotPatchLoginReport.CreateHotPatchLog(
                                                        "update_check_passed", "success")), await s.Complete(),
                                                LauncherLog_1.LauncherLog.Info("热更流程执行完毕，开始进入游戏场景"),
                                                HotPatchLogReport_1.HotPatchLogReport.ReportLogin(
                                                    HotPatchLogReport_1.LoginLogEventDefine.Update,
                                                    "update_success"), h.success = !0, p.s_step_result =
                                                LauncherSerialize_1.LauncherJson.Stringify(h),
                                                HotPatchLogReport_1.HotPatchLogReport.Report(p),
                                                new HotPatchLogReport_1.HotPatchLog), P = (d.s_step_id =
                                                "launcher_hp_check_driver", HotPatchLogReport_1
                                                .HotPatchLogReport.Report(d), await HotPatch.wSr(r),
                                                new HotPatchLogReport_1.HotPatchLog), n = (P.s_step_id =
                                                "launcher_hp_compile_shader", HotPatchLogReport_1
                                                .HotPatchLogReport.Report(P), await HotPatch.BSr(r),
                                                new HotPatchLogReport_1.HotPatchLog), o = (n.s_step_id =
                                                "launcher_hp_close_view", HotPatchLogReport_1.HotPatchLogReport
                                                .Report(n), await r.CloseHotFix(), new HotPatchLogReport_1
                                                .HotPatchLog), l = (o.s_step_id = "launcher_hp_call_finish",
                                                HotPatchLogReport_1.HotPatchLogReport.Report(o), HotPatch.PSr(!
                                                    0, s), new HotPatchLogReport_1.HotPatchLog);
                                            l.s_step_id = "launcher_hp_all_complete", HotPatchLogReport_1
                                                .HotPatchLogReport.Report(l), HotFixManager_1.HotFixManager
                                                .LoginData && HotPatchLogReport_1.HotPatchLoginReport
                                                .ReportGameLoadComplete(HotPatchLogReport_1.HotPatchLoginReport
                                                    .CreateHotPatchLog("game_load_complete", "success",
                                                        "game_load_complete", HotFixManager_1.HotFixManager
                                                        .LoginData.Uid)), PreDownloadManager_1.PreDownloadManager
                                                .Get()
                                        }
                                    } else HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1
                                            .HotPatchReportData.CreateData(6, new Map([
                                                ["eventParams", "update_voice_update_resource_fail"]
                                            ]))), HotPatchLogReport_1.HotPatchLogReport.ReportLogin(
                                            HotPatchLogReport_1.LoginLogEventDefine.Update, "update_failed"), h
                                        .success = !1, h.info = "update game resources failed", p.s_step_result =
                                        LauncherSerialize_1.LauncherJson.Stringify(h), HotPatchLogReport_1
                                        .HotPatchLogReport.Report(p)
                                }
                            }
                        } else HotPatchLogReport_1.HotPatchLogReport.ReportLogin(HotPatchLogReport_1
                                .LoginLogEventDefine.Update, "update_failed"), h.success = !1, h.info =
                            "update launcher failed", p.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(
                                h), HotPatchLogReport_1.HotPatchLogReport.Report(p), HotPatchKuroSdk_1
                            .HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(6, new Map([
                                ["eventParams", "update_launcher_updateResource_failed"]
                            ])))
                    }
                }
            } else HotPatchLogReport_1.HotPatchLogReport.ReportLogin(HotPatchLogReport_1.LoginLogEventDefine.Update,
                    "update_failed"), h.success = !1, h.info = "get remmote version config failed", p
                .s_step_result = LauncherSerialize_1.LauncherJson.Stringify(h), HotPatchLogReport_1
                .HotPatchLogReport.Report(p), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1
                    .HotPatchReportData.CreateData(3, new Map([
                        ["eventParams", "update_remote_failed"]
                    ])))
        } else HotPatchLogReport_1.HotPatchLogReport.ReportLogin(HotPatchLogReport_1.LoginLogEventDefine.Update,
                "update_failed"), h.success = !1, h.info = "get local app version failed", p.s_step_result =
            LauncherSerialize_1.LauncherJson.Stringify(h), HotPatchLogReport_1.HotPatchLogReport.Report(p),
            HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(3, new Map([
                ["eventParams", "update_start_failed"]
            ])))
    }
    static bSr(e, t) {
        var a = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRHIDeviceName();
        if (t && !a.includes("Adreno")) return e;
        t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRHIDriverVersion(), a = t.split("V@");
        let o = "",
            r = e;
        e = (o = 1 < a.length ? a[1] : o)
            .match(/\d+/g);
        return e && 0 < e.length && (r = parseInt(e[0])), LauncherLog_1.LauncherLog.Info("", ["DriverVersion", t], [
            "glVersion", r
        ]), r
    }
    static async rga(e, t, a = !1) {
        var o, r, c = new HotPatchLogReport_1.HotPatchLog,
            i = (c.s_step_id = "launcher_hp_check_ios_devive_support", {
                success: !0
            });
        return "IOS" !== e ? (i.info = {
                platform: e,
                noHotPatchProcedure: a
            }, c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(i), HotPatchLogReport_1
            .HotPatchLogReport.Report(c), !0) : ((o = new Set)
            .add("iPadMini4"), o.add("iPadAir2"), r = UE.KuroRenderingRuntimeBPPluginBPLibrary
            .GetDeviceProfileProfileName(), i.info = {
                platform: e,
                device: r,
                noHotPatchProcedure: a
            }, LauncherLog_1.LauncherLog.Info("print ios device info.", ["device", r]), o.has(r) ? (i
                .success = !1, c.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(i),
                HotPatchLogReport_1.HotPatchLogReport.Report(c), LauncherLog_1.LauncherLog.Info(
                    "ios device is not support! app will quit.", ["device", r]), await t.ShowDialog(!1,
                    "HotFixTipsTitle", "MobileChipOutOfVersion", void 0, void 0, "ConfirmText"), AppUtil_1
                .AppUtil.QuitGame("DeviceSupport"), await t.WaitFrame(), !1) : (c.s_step_result =
                LauncherSerialize_1.LauncherJson.Stringify(i), HotPatchLogReport_1.HotPatchLogReport.Report(c),
                !0))
    }
    static async wSr(e) {
        var t;
        "Android" === cpp_1.KuroApplication.IniPlatformName() && 0 < (t = HotPatch.bSr(-1, !1)) && t < 378 &&
            await e.ShowDialog(!1, "HotFixTipsTitle", "MobileDriverOutOfVersion", void 0, void 0, "ConfirmText")
    }
    static async BSr(e) {
        UE.KuroLauncherLibrary.ResumeCompileShader();
        let t = UE.KuroLauncherLibrary.GetRemainPrecompileShaders();
        if (t <= 0) LauncherLog_1.LauncherLog.Info("precompile shaders remain <= 0", ["remain", t]);
        else {
            var a = UE.KuroLauncherLibrary.GetTotalPrecompileShaders();
            if (a < t) LauncherLog_1.LauncherLog.Error("precompile shaders total < remain.", ["remain", t], [
                "total", a
            ]);
            else {
                var o = new HotPatchLogReport_1.HotPatchLog,
                    r = (o.s_step_id = "start_show_precompile_shader", {
                        remain: t,
                        total: a
                    });
                for (o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(r), HotPatchLogReport_1
                    .HotPatchLogReport.Report(o), e.ShowInfo(!0, void 0), LauncherLog_1.LauncherLog.Info(
                        "begin show precompile shaders progress.", ["remain", t], ["total", a]), await e.WaitFrame(
                        15), UE.KuroLauncherLibrary.SetPrecompileShaderBatchMode(NetworkDefine_1
                        .ETsCompileShaderBatchMode.Precompile); 0 < t;) {
                    var c = (a - t) / a,
                        i = (100 * c)
                        .toFixed(0) + "%";
                    LauncherLog_1.LauncherLog.Debug("precompile shaders progress.", ["remain", t], ["total", a], [
                        "rate", c
                    ], ["percent", i]), await e.UpdateProgress(!0, c, "CompilingShader", i), await e.WaitFrame(
                        15), t = UE.KuroLauncherLibrary.GetRemainPrecompileShaders()
                }
                await e.UpdateProgress(!0, 1, "CompilingShader", "100%"), await e.WaitFrame();
                r = new HotPatchLogReport_1.HotPatchLog;
                r.s_step_id = "end_show_precompile_shader", HotPatchLogReport_1.HotPatchLogReport.Report(r)
            }
        }
    }
    static ClearPatch() {
        LauncherLog_1.LauncherLog.Info("开始清理补丁！");
        var e, t = new HotPatchLogReport_1.HotPatchLog,
            t = (t.s_step_id = "clear_patch_resources", HotPatchLogReport_1.HotPatchLogReport.Report(t),
                ResPackageInfo_1.ResPackageInfo.LauncherInfo.ClearRecord(), ResPackageInfo_1.ResPackageInfo
                .ResourceInfo.ClearRecord(), ResPackageInfo_1.ResPackageInfo.GetAllLanguageInfos());
        for (const _ of t) _.ClearRecord();
        for ([, e] of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo) e.ClearRecord();
        LauncherLog_1.LauncherLog.Info("清理全量包,精简包选择记录"), LauncherStorageLib_1.LauncherStorageLib.DeleteDeviceSaved(
            LauncherStorageLib_1.ELauncherStorageDeviceKey.SelectedMaxOrMinPackType);
        var t = new HotPatchLogReport_1.HotPatchLog,
            a = (t.s_step_id = "clear_patch_check", new Array),
            o = UE.KuroLauncherLibrary.GameSavedDir() + "Resources/" + UE.KuroLauncherLibrary.GetAppVersion(),
            r = UE.KuroStaticLibrary.GetFilesRecursive(o, "*", !0, !1),
            c = r.Num();
        for (let e = 0; e < c; e++) {
            var i = r.Get(e);
            a.push(i)
        }
        o = LauncherSerialize_1.LauncherJson.Stringify(a), t.s_step_result = o, HotPatchLogReport_1
            .HotPatchLogReport.Report(t), t = (0, puerts_1.$ref)(void 0);
        UE.KuroLauncherLibrary.Encrypt(o, t) ? LauncherLog_1.LauncherLog.Info("clear patch!", ["ret", (0, puerts_1
                .$unref)(t)]) : LauncherLog_1.LauncherLog.Info("clear patch!", ["ret", o]), LauncherProcedure_1
            .LauncherProcedure.Destroy(), cpp_1.UKuroAnimJsSubsystem.UnregisterUpdateAnimInfoFunction(HotPatch.USr),
            UE.KuroSqliteLibrary.CloseAllConnections(), UE.KuroPrepareStatementLib.CloseAllConnection(), UE
            .KuroGameBudgetBlueprintDefine.Clear(), HotFixSceneManager_1.HotFixSceneManager.StopHotPatchBgm(), UE
            .KuroLauncherLibrary.WillClearPatchPaks(), UE.GameplayStatics.OpenLevel(HotPatch.RSr, new UE.FName(
                "/Game/Aki/Map/Launch/Bootstrap"))
    }
}(exports.HotPatch = HotPatch)
.State = 0, HotPatch.xSr = new AppPathMisc_1.AppPathMisc, HotPatch.HotFixSceneManager = new HotFixSceneManager_1
    .HotFixSceneManager, HotPatch.KSa = new HotFixGameSettingManager_1.HotFixGameSettingManager;
//# sourceMappingURL=HotPatch.js.map
