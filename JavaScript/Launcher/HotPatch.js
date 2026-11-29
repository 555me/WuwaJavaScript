"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HotPatch = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
AppLinks_1 = require("./AppLinks");
BaseConfigController_1 = require("./BaseConfig/BaseConfigController");
ResPackageInfo_1 = require("./DiffPatch/Data/ResPackageInfo");
AndroidDiffPatchProcedure_1 = require("./DiffPatch/Procedure/AndroidDiffPatchProcedure");
IosDiffPatchProcedure_1 = require("./DiffPatch/Procedure/IosDiffPatchProcedure");
OHDiffPatchProcedure_1 = require("./DiffPatch/Procedure/OHDiffPatchProcedure");
OhtersDiffPatchProcedure_1 = require("./DiffPatch/Procedure/OhtersDiffPatchProcedure");
DiffUpdate_1 = require("./DiffPatch/Update/DiffUpdate");
UpdateEvent_1 = require("./DiffPatch/Update/UpdateEvent");
VideoResUpdate_1 = require("./DiffPatch/Update/VideoResUpdate");
UrlPrefixDownload_1 = require("./Download/UrlPrefixDownload");
HotPatchKuroSdk_1 = require("./HotPatchKuroSdk/HotPatchKuroSdk");
SdkReportData_1 = require("./HotPatchKuroSdk/SdkReportData");
HotPatchLogReport_1 = require("./HotPatchLogReport");
HotPatchPushSdk_1 = require("./HotPatchPushSdk/HotPatchPushSdk");
LauncherProcedure_1 = require("./LauncherProcedure");
LauncherLogUploadHelper_1 = require("./LogUpload/LauncherLogUploadHelper");
NetworkDefine_1 = require("./NetworkDefine");
PackageUpdateController_1 = require("./PackageUpdate/PackageUpdateController");
CloudGameManagerLauncher_1 = require("./Platform/CloudGameManagerLauncher");
Platform_1 = require("./Platform/Platform");
PlatformSdkConfig_1 = require("./Platform/PlatformSdk/PlatformSdkConfig");
PlatformSdkManagerNew_1 = require("./Platform/PlatformSdk/PlatformSdkManagerNew");
HotPatchInputManager_1 = require("./PlayerInput/HotPatchInputManager");
PreDownloadManager_1 = require("./PreDownload/PreDownloadManager");
RemoteConfig_1 = require("./RemoteConfig");
LauncherServer_1 = require("./Server/LauncherServer");
ThinkDataLaunchReporter_1 = require("./ThinkDataReport/ThinkDataLaunchReporter");
HotFixGameSettingManager_1 = require("./Ui/HotFix/HotFixGameSettingManager");
HotFixManager_1 = require("./Ui/HotFix/HotFixManager");
HotFixSceneManager_1 = require("./Ui/HotFix/HotFixSceneManager");
AppPathMisc_1 = require("./Update/AppPathMisc");
AppUtil_1 = require("./Update/AppUtil");
LanguageUpdateManager_1 = require("./Update/LanguageUpdateManager");
PakKeyUpdate_1 = require("./Update/PakKeyUpdate");
ResourceUpdateManager_1 = require("./Update/ResourceDiffUpdate/ResourceUpdateManager");
LauncherAudio_1 = require("./Util/LauncherAudio");
LauncherDeviceTierLib_1 = require("./Util/LauncherDeviceTierLib");
LauncherLog_1 = require("./Util/LauncherLog");
LauncherSerialize_1 = require("./Util/LauncherSerialize");
LauncherPackageStateLib_1 = require("./Util/LauncherPackageStateLib");
LauncherStorageLib_1 = require("./Util/LauncherStorageLib");
NearbyQuitGate_1 = require("./Util/NearbyQuitGate");
ProcedureUtil_1 = require("./Util/ProcedureUtil");
class HotPatch
{
    static Start(e, a)
    {
        UE.KuroRenderingRuntimeBPPluginBPLibrary.SetSceneRenderingState(e, !0), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "r.fog 1");
        var t = UE.KuroLauncherLibrary.GetAppVersion();
        t = UE.KuroLauncherLibrary.GameSavedDir() + `Resources/${t}/Mount/MountLauncher.txt`;
        let o = "";
        var r = (0, puerts_1.$ref)(void 0);
        t = (LauncherLog_1.LauncherLog.Info("manifest path", ["path", t]), UE.BlueprintPathsLibrary.FileExists(t) && UE.KuroStaticLibrary.LoadFileToString(r, t) && (LauncherLog_1.LauncherLog.Info("取到launcher挂载清单的值"); o = (o = (0, puerts_1.$unref)(r)).split("::Del::")[0] || ""), LauncherStorageLib_1.LauncherStorageLib.GetDeviceSavedString("__kr_blvr__", ""));
        r = t !== o;
        t = (LauncherLog_1.LauncherLog.Info("修复launcher而重启", ["kr_br", r], ["cur", o], ["blvr", t]), new HotPatchLogReport_1.HotPatchLog);
        i = (t.s_step_id = "fix_launcher_restart_tiwce",
        {
            kr_br: r
        });
        t.s_step_result = JSON.stringify(i), HotPatchLogReport_1.HotPatchLogReport.Report(t), r ? (LauncherStorageLib_1.LauncherStorageLib.SetDeviceSavedString("__kr_blvr__", o), LauncherLog_1.LauncherLog.Info("热更器因 kr_br 重启"), LauncherProcedure_1.LauncherProcedure.Destroy(), UE.KuroSqliteLibrary.CloseAllConnections(), UE.KuroRenderingRuntimeBPPluginBPLibrary.SetSceneRenderingState(e, !1), UE.KismetSystemLibrary.ExecuteConsoleCommand(e, "r.fog 0"), UE.KuroLauncherLibrary.ReloadShaderLibrary(), UE.GameplayStatics.OpenLevel(e, new UE.FName("/Game/Aki/Map/Launch/Bootstrap"))) : (HotPatch.RSr = e; HotPatch.USr = a, LauncherLog_1.LauncherLog.Info("初始化Push"), HotPatchPushSdk_1.HotPatchPushSdk.StartPush(), LauncherLog_1.LauncherLog.Info("结束Push"), HotPatchKuroSdk_1.HotPatchKuroSdk.Init(), LauncherAudio_1.LauncherAudio.Init(), HotPatchLogReport_1.HotPatchLoginReport.Report(HotPatchLogReport_1.HotPatchLoginReport.CreateHotPatchLog("device_startup", "success")), HotPatch.HotFixSceneManager.SetupScene(e), HotPatch.KSa.ApplyGameSettings(), LauncherLog_1.LauncherLog.Info("播放启动进入镜头(睁开眼睛)"), Platform_1.Platform.IsCloudGame() && (LauncherLog_1.LauncherLog.Info("CloudGame HotPatchEnterGame"), UE.KuroCloudGameWrapper.SendDataToPipeBinary("HotPatchEnterGame")), HotPatch.HotFixSceneManager.PlayStartLaunchSeq(), HotPatch.HotFixSceneManager.PlayBlackSeq(() =>
        {
            HotPatch.ProcessLineDiff(e).catch(e =>
            {
                LauncherLog_1.LauncherLog.ErrorWithStack(e.message, e)
            })
        }))
    }
    static StartLogin()
    {
        HotPatch.USr.MountGamePak(), LauncherLog_1.LauncherLog.Info("Game Pak mounted, preloading Blueprint Types."), UE.KuroLauncherLibrary.ReloadShaderLibrary(), UE.KuroLauncherLibrary.PreloadRequiredBp(), UE.KuroStaticLibrary.IsEditor(HotPatch.USr) || UE.KismetSystemLibrary.ExecuteConsoleCommand(HotPatch.USr.GetWorld(), "DisableAllScreenMessages"), UE.Actor.SetKuroNetMode(1), LauncherLog_1.LauncherLog.Info("Launch success, ready to call main. Byebye launcher."), BaseConfigController_1.BaseConfigController.LoadConfigVersion(), BaseConfigController_1.BaseConfigController.LoadPatchBuildInfo(!0), UE.WwiseExternalSourceStatics.InitExternalSourceConfigs(), UE.PuertsBlueprintLibrary.SetEnableBlueprintBind(!0), require("../Game/Main")
    }
    static PSr(e, a, t)
    {
        UE.KismetSystemLibrary.ControlScreensaver(!0);
        HotPatch.State = 3, LauncherLog_1.LauncherLog.Info("热更完成"), HotPatch.HotFixSceneManager.Destroy(), e && a instanceof OHDiffPatchProcedure_1.OpenHarmonyDiffPatchProcedure && a.CleanupPresetResources(), Platform_1.Platform.IsCloudGameRunningHotPatch() ? AppUtil_1.AppUtil.QuitGameOnPatchSuccess("HotPatchFinish", t ?? e) : HotPatch.StartLogin()
    }
    static async ProcessLineDiff(e)
    {
        UE.KismetSystemLibrary.ControlScreensaver(!1), LauncherLog_1.LauncherLog.Info("热更开始");
        HotPatch.State = 1;
        var t = UE.KuroLauncherLibrary.NeedHotPatch();
        LauncherLog_1.LauncherLog.Info("包的构建类型是否需要执行热更流程", ["needHotPatch", t]), HotPatch.I3S();
        HotFixManager_1.HotFixManager.ApplyTierChangeHandler = (e, a) =>
        {
            HotPatch.ApplyTierChange(e, a)
        };
        const o = new HotFixManager_1.HotFixManager;
        await o.Init(e), UE.GameplayStatics.GetPlayerController(e, 0).bShowMouseCursor = !0;
        let a = void 0;
        a = Platform_1.Platform.IsPs5Platform() ? async (e, a) => (await o.ShowDialog(!1, "HotFixTipsTitle", "GetRemoteConfigFailed", void 0, void 0, "HotFixRetry"), a()): async (e, a) =>
        {
            return await o.ShowDialog(!0, "HotFixTipsTitle", "GetRemoteConfigFailed", "HotFixQuit", "HotFixRetry", void 0) ? a() : (AppUtil_1.AppUtil.QuitGame("ProcessLine"), await o.WaitFrame(),
            {
                Success: !0
            })
        };
        const r = async () =>
        {
            return {
                Success: await BaseConfigController_1.BaseConfigController.RequestBaseData(o)
            }
        };
        if (await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(r, a), PlatformSdkManagerNew_1.PlatformSdkManagerNew.IfNeedPlatformSdkConfig)
        {
            const r = async () =>
            {
                return {
                    Success: await PlatformSdkConfig_1.PlatformSdkConfig.RequestBaseData(o)
                }
            };
            await (0, ProcedureUtil_1.whetherRepeatDoOnFailedAsync)(r, a)
        }
        let i = PlatformSdkManagerNew_1.PlatformSdkManagerNew.Initialize(e);
        if (!i)
        {
            var c = async () => o.ShowDialog(!1, "HotFixTipsTitle", "SdkInitializeFail", void 0, void 0, "HotFixQuit");
            if (!Platform_1.Platform.IsPs5Platform()) return void(await c() && AppUtil_1.AppUtil.QuitGame("ProcessLine"));
            for (; !i;) await c(), await HotPatchInputManager_1.HotPatchInputManager.WaitAnyKeyPress(), PlatformSdkManagerNew_1.PlatformSdkManagerNew.UnInitialize();
            i = PlatformSdkManagerNew_1.PlatformSdkManagerNew.Initialize(e)
        }
        let _ = await o.ShowPrivacyProtocolView();
        if (!_)
        {
            if (!Platform_1.Platform.IsPs5Platform()) return void AppUtil_1.AppUtil.QuitGame("ProcessLine");
            for (; !_;) await HotPatchInputManager_1.HotPatchInputManager.WaitAnyKeyPress();
            _ = await o.ShowPrivacyProtocolView()
        }
        ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.InitializeInstance(), LauncherLogUploadHelper_1.LauncherLogUploadHelper.InitLogUpload(), AppLinks_1.AppLinks.Init(), LauncherAudio_1.LauncherAudio.InitIosAuditPackage();
        var n = cpp_1.KuroApplication.IniPlatformNameIncludeEditor();
        h = (HotPatchLogReport_1.HotPatchLogReport.ReportLogin(HotPatchLogReport_1.LoginLogEventDefine.Update, "update_start"), new HotPatchLogReport_1.HotPatchLog);
        h = (h.s_step_id = "start_hot_patch", HotPatchLogReport_1.HotPatchLogReport.Report(h), new HotPatchLogReport_1.HotPatchLog);
        p = {
            success: !0
        };
        u = (h.s_step_id = "end_hot_patch", new HotPatchLogReport_1.HotPatchLog);
        P = UE.KuroVariableFunctionLibrary.HasStringValue("back_to_game");
        L = (u.s_step_id = "need_hot_patch_logic",
        {
            success: !0
        });
        if (L.info = {
                NeedHotPatch: t,
                NeedBackToGame: P
            }, !t)
        {
            L.success = !1;
            u.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(L), HotPatchLogReport_1.HotPatchLogReport.Report(u);
            p.info = L.info;
            h.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(p), HotPatchLogReport_1.HotPatchLogReport.Report(h), LauncherLog_1.LauncherLog.Info("应用配置了不需要执行热更流程，直接进入游戏", ["NeedHotPatch", t]), RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled() && (s = (t = LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetActiveTier()) === LauncherDeviceTierLib_1.ETier.None; RemoteConfig_1.RemoteInfo.ActiveTier = s ? LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetHighestSupportTier() : t, LauncherLog_1.LauncherLog.Info("非热更包初始化资源档位", ["tier", (0, LauncherDeviceTierLib_1.TierToLabel)(RemoteConfig_1.RemoteInfo.ActiveTier) || "None"], ["source", s ? "最高支持档位" : "启动参数或本地记录"])), LanguageUpdateManager_1.LanguageUpdateManager.Init(HotPatch.RSr);
            const f = await HotPatch.rga(n, o, !0);
            return f ? (await HotPatch.wSr(o), await HotPatch.BSr(o), o.Destroy(), void HotPatch.PSr(!1)) : void 0
        }
        u.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(L), HotPatchLogReport_1.HotPatchLogReport.Report(u);
        t = UE.KuroLauncherLibrary.IsSeparateVideo();
        let d = void 0;
        d = new("Android" === n ? AndroidDiffPatchProcedure_1.AndroidDiffPatchProcedure : "OpenHarmony" === n ? OHDiffPatchProcedure_1.OpenHarmonyDiffPatchProcedure : "IOS" === n ? IosDiffPatchProcedure_1.IosDiffPatchProcedure : OhtersDiffPatchProcedure_1.OthersDiffPatchProcedure)(HotPatch.xSr, o), VideoResUpdate_1.VideoResUpdate.Init(HotPatch.xSr, t, !UE.KuroStaticLibrary.DirectoryExists(HotPatch.xSr.GetPatchSaveDir())), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(1, new Map([["eventParams", "update_start"]])));
        var s = new HotPatchLogReport_1.HotPatchLog;
        L = (s.s_step_id = "launcher_hp_pre_start", HotPatchLogReport_1.HotPatchLogReport.Report(s), HotPatchLogReport_1.HotPatchLoginReport.Report(HotPatchLogReport_1.HotPatchLoginReport.CreateHotPatchLog("update_start", "success")), await d.Start());
        if (L)
        {
            HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(2, new Map([["eventParams", "update_start"]]))), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(1, new Map([["eventParams", "update_remote"]])));
            HotPatch.State = 2;
            u = new HotPatchLogReport_1.HotPatchLog;
            if (u.s_step_id = "launcher_hp_get_remote_ver_config", HotPatchLogReport_1.HotPatchLogReport.Report(u); L = await d.GetRemoteVersionConfig())
            {
                HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(2, new Map([["eventParams", "update_remote"]]))), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(1, new Map([["eventParams", "check_app_version"]])));
                t = new HotPatchLogReport_1.HotPatchLog;
                s = (t.s_step_id = "check_app_version", await d.IsAppVersionChange());
                if (s)
                {
                    LauncherLog_1.LauncherLog.Info("需要更新app", ["CurAppVer", UE.KuroLauncherLibrary.GetAppVersion()], ["LatestAppVer", RemoteConfig_1.RemoteInfo.NewConfig.PackageVersion]);
                    const R = {
                        NeedUpdateApp: !0
                    };
                    t.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(R), HotPatchLogReport_1.HotPatchLogReport.Report(t), HotPatchLogReport_1.HotPatchLogReport.ReportLogin(HotPatchLogReport_1.LoginLogEventDefine.Update, "update_failed");
                    p.success = !1;
                    p.info = "app need update";
                    h.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(p), HotPatchLogReport_1.HotPatchLogReport.Report(h), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(3, new Map([["eventParams", "check_app_version_failed"]]))), await PackageUpdateController_1.PackageUpdateController.TryOpenPackageUpdateTipsView(o), void await o.WaitFrame()
                }
                else
                {
                    const R = {
                        NeedUpdateApp: !1
                    };
                    t.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(R), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(2, new Map([["eventParams", "check_app_version"]])));
                    t.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(
                    {
                        NeedUpdateApp: !1
                    }), HotPatchLogReport_1.HotPatchLogReport.Report(t), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(4, new Map([["eventParams", "update_launcher"]]))), ResPackageInfo_1.ResPackageInfo.Init(HotPatch.xSr), PakKeyUpdate_1.PakKeyUpdate.Init(this.xSr), VideoResUpdate_1.VideoResUpdate.SetViewMgr(o), await ResourceUpdateManager_1.ResourceDiffUpdaterManager.Init();
                    var u = BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTip();
                    s = BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip();
                    g = cpp_1.KuroApplication.IniPlatformName();
                    if (LauncherLog_1.LauncherLog.Info("[iOS母包] [BackToGame] [ProcessLineDiff] 是否跳过热更", ["needBackToGame", P], ["iosAuditFirstDownloadTip", u], ["iosAuditFirstDownloadTipWithSkip", s], ["platformName", g]), P || s) P && (LauncherLog_1.LauncherLog.Info("跳过热更时取 pak 数据."), await PakKeyUpdate_1.PakKeyUpdate.CheckPakKey(void 0, void 0), VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo()) && await PakKeyUpdate_1.PakKeyUpdate.CheckVideoPakKey(void 0, void 0), LanguageUpdateManager_1.LanguageUpdateManager.Init(HotPatch.RSr), RemoteConfig_1.RemoteInfo.IsResourceQualityTierEnabled() && RemoteConfig_1.RemoteInfo.ActiveTier === LauncherDeviceTierLib_1.ETier.None && (RemoteConfig_1.RemoteInfo.ActiveTier = LauncherDeviceTierLib_1.LauncherDeviceTierLib.GetHighestSupportTier(), LauncherLog_1.LauncherLog.Info("跳过热更, 未定档自动取最高支持档位", ["tier", RemoteConfig_1.RemoteInfo.ActiveTier])), o.Destroy(), HotPatch.PSr(!1);
                    else
                    {
                        o.TryShowNoticeBtn();
                        u = new HotPatchLogReport_1.HotPatchLog;
                        g = (u.s_step_id = "launcher_hp_update_launcher", HotPatchLogReport_1.HotPatchLogReport.Report(u), new UrlPrefixDownload_1.UrlPrefixDownload);
                        s = new UpdateEvent_1.UpdateReportEvent("launcher");
                        P = new UpdateEvent_1.UpdateUiEvent(o, "launcher");
                        u = [ResPackageInfo_1.ResPackageInfo.LauncherInfo];
                        u = new DiffUpdate_1.DiffUpdate(u, g, P, s);
                        if (await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(); L = await d.UpdateResource(!1, u, !0))
                        {
                            var g = new HotPatchLogReport_1.HotPatchLog;
                            P = (g.s_step_id = "launcher_hp_mount_launcher", HotPatchLogReport_1.HotPatchLogReport.Report(g), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(5, new Map([["eventParams", "update_launcher"]]))), new HotPatchLogReport_1.HotPatchLog);
                            s = (P.s_step_id = "launcher_hp_wether_reboot_launcher", HotPatchLogReport_1.HotPatchLogReport.Report(P), u.NeedReboot());
                            if (s) u.MountFiles(), (g = new HotPatchLogReport_1.HotPatchLog).s_step_id = "restart_launcher", HotPatchLogReport_1.HotPatchLogReport.Report(g);
                            p.success = !0;
                            p.info = "restart launcher";
                            h.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(p), HotPatchLogReport_1.HotPatchLogReport.Report(h), LauncherLog_1.LauncherLog.Info("热更器有更新需要重启，开始重启热更器！"), HotFixSceneManager_1.HotFixSceneManager.StopHotPatchBgm(), o.Destroy(), LauncherProcedure_1.LauncherProcedure.Destroy(), UE.KuroSqliteLibrary.CloseAllConnections(), UE.GameplayStatics.OpenLevel(HotPatch.RSr, new UE.FName("/Game/Aki/Map/Launch/Bootstrap"));
                            else
                            {
                                const f = await HotPatch.rga(n, o);
                                if (f)
                                {
                                    var P = new HotPatchLogReport_1.HotPatchLog;
                                    g = (P.s_step_id = "log_sdk_login", HotPatchLogReport_1.HotPatchLogReport.Report(P), o.RefreshViewLoginStateBeforeLogin(), LauncherServer_1.LauncherServer.PingAllRegion(), await HotFixManager_1.HotFixManager.SdkLogin(o.RefreshViewLoginStateOnLoginSuccess), LauncherLog_1.LauncherLog.Info("HotFix阶段-完成登录"), HotFixManager_1.HotFixManager.LoginData ? HotPatchLogReport_1.HotPatchLoginReport.Report(HotPatchLogReport_1.HotPatchLoginReport.CreateHotPatchLog("pre_login_initial", "success", "pre_login_initial", HotFixManager_1.HotFixManager.LoginData.Uid)) : HotPatchLogReport_1.HotPatchLoginReport.Report(HotPatchLogReport_1.HotPatchLoginReport.CreateHotPatchLog("pre_login_initial", "fail")), new HotPatchLogReport_1.HotPatchLog);
                                    P = (g.s_step_id = "launcher_hp_pak_key_update", HotPatchLogReport_1.HotPatchLogReport.Report(g), await PakKeyUpdate_1.PakKeyUpdate.CheckPakKey(void 0, void 0), VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo() && await PakKeyUpdate_1.PakKeyUpdate.CheckVideoPakKey(void 0, void 0), LanguageUpdateManager_1.LanguageUpdateManager.Init(HotPatch.RSr), new HotPatchLogReport_1.HotPatchLog);
                                    g = (P.s_step_id = "launcher_hp_update_resource", HotPatchLogReport_1.HotPatchLogReport.Report(P), new UrlPrefixDownload_1.UrlPrefixDownload);
                                    P = new UpdateEvent_1.UpdateReportEvent("resource");
                                    l = new UpdateEvent_1.UpdateUiEvent(o, "resource");
                                    let e = [ResPackageInfo_1.ResPackageInfo.ResourceInfo];
                                    var H = ResPackageInfo_1.ResPackageInfo.GetAllLanguageInfos();
                                    let a = !1;
                                    for (const w of H) w.SkipLangUpdateButMountFileModify() && (a = !0);
                                    e = e.concat(H);
                                    H = new DiffUpdate_1.DiffUpdate(e, g, l, P);
                                    if (H.AddSpaceNotEnoughHandler((e, a, t) =>
                                        {
                                            ResourceUpdateManager_1.ResourceDiffUpdaterManager.ReportResDownloadDeviceStorageState(e, a, t)
                                        }), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(4, new Map([["eventParams", "update_voice"]]))); d.RegistryExtraPack = async (e, a) => ResourceUpdateManager_1.ResourceDiffUpdaterManager.CheckOptionalPacks(e, a), await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(); L = await d.UpdateResource(!0, H, !1), ResourceUpdateManager_1.ResourceDiffUpdaterManager.ReportInitialResDownloadState(L), L)
                                    {
                                        HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(5, new Map([["eventParams", "update_voice"]])));
                                        g = new HotPatchLogReport_1.HotPatchLog;
                                        l = (g.s_step_id = "launcher_hp_pre_complete", HotPatchLogReport_1.HotPatchLogReport.Report(g), HotFixManager_1.HotFixManager.LoginData ? HotPatchLogReport_1.HotPatchLoginReport.Report(HotPatchLogReport_1.HotPatchLoginReport.CreateHotPatchLog("update_finish", "success", "update_finish", HotFixManager_1.HotFixManager.LoginData.Uid)) : HotPatchLogReport_1.HotPatchLoginReport.Report(HotPatchLogReport_1.HotPatchLoginReport.CreateHotPatchLog("update_finish", "success")), await NearbyQuitGate_1.NearbyQuitGate.ParkIfPending(), d.PreComplete(), new HotPatchLogReport_1.HotPatchLog);
                                        P = (l.s_step_id = "launcher_hp_wether_restart_app", HotPatchLogReport_1.HotPatchLogReport.Report(l); s = H.NeedReboot(), UE.KuroLauncherLibrary.IsStartupMountSuccess());
                                        if (s || a || !P)
                                        {
                                            L = new HotPatchLogReport_1.HotPatchLog;
                                            if (L.s_step_id = "need_restart_app_to_complete_update", HotPatchLogReport_1.HotPatchLogReport.Report(L); p.success = !0; p.info = "need restart app to complete update"; h.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(p), HotPatchLogReport_1.HotPatchLogReport.Report(h), CloudGameManagerLauncher_1.CloudGameManagerLauncher.IsPreLaunch) return void AppUtil_1.AppUtil.QuitGame("ProcessLine");
                                            let e = !1;
                                            a = ("Windows" === n && (l = "172" === (g = HotPatchKuroSdk_1.HotPatchKuroSdk.GetChannelId()) || "170" === g || "205" === g, Platform_1.Platform.IsCloudGame() || l || (e = !0)), s && H.IsHotFixOrNot() ? "HotFixRestartToCompleteHotFix" : "HotFixRestartToRepairFiles");
                                            t = "HotFixQuit";
                                            e && (a = "HotFixRestartToCompleteHotFix" === a ? "HotFixRestartToCompleteHotFixWin" : "HotFixRestartToRepairFilesWin"; t = "ConfirmText"), void(await o.ShowDialog(!1, "HotFixTipsTitle", a, void 0, void 0, t) && ("Windows" === n ? (e && UE.KuroLauncherLibrary.CreateRestartFile(), AppUtil_1.AppUtil.QuitGame("ProcessLine")) : "IOS" === n || "Mac" === n || "OpenHarmony" === n ? AppUtil_1.AppUtil.QuitGame("ProcessLine") : UE.KuroLauncherLibrary.RestartApplication('@echo off\nset /a "pid=%~1"\nset "exe_path=%~2"\n:waitloop\ntasklist | findstr /C:" %pid% " >nul\nif errorlevel 1 (\n\tgoto launch\n) else (\n\ttaskkill /pid %pid% /f >nul\n\ttimeout /t 1 /nobreak >nul\n\tgoto waitloop\n)\n:launch\nstart "" "%exe_path%"\nexit 0')))
                                        }
                                        else if (await d.IsPostUpdateAppVersionChange())
                                        {
                                            LauncherLog_1.LauncherLog.Info("需要更新app", ["CurAppVer", UE.KuroLauncherLibrary.GetAppVersion()], ["LatestAppVer", RemoteConfig_1.RemoteInfo.NewConfig.LauncherPackageVersion]);
                                            const R = {
                                                NeedUpdateApp: !0
                                            };
                                            t.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(R), HotPatchLogReport_1.HotPatchLogReport.Report(t), HotPatchLogReport_1.HotPatchLogReport.ReportLogin(HotPatchLogReport_1.LoginLogEventDefine.Update, "update_failed");
                                            p.success = !1;
                                            p.info = "app need update";
                                            h.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(p), HotPatchLogReport_1.HotPatchLogReport.Report(h), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(3, new Map([["eventParams", "check_app_version_failed"]]))), await PackageUpdateController_1.PackageUpdateController.TryOpenPackageUpdateTipsView(o), void await o.WaitFrame()
                                        }
                                        else
                                        {
                                            HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(4, new Map([["eventParams", "mount_pak"]])));
                                            P = new HotPatchLogReport_1.HotPatchLog;
                                            L = (P.s_step_id = "launcher_hp_mount_resource", HotPatchLogReport_1.HotPatchLogReport.Report(P), H.MountFiles(), VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo() && VideoResUpdate_1.VideoResUpdate.MountPaks(), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(5, new Map([["eventParams", "mount_pak"]]))), new HotPatchLogReport_1.HotPatchLog);
                                            g = (L.s_step_id = "launcher_hp_procedure_complete", HotPatchLogReport_1.HotPatchLogReport.Report(L), HotPatchLogReport_1.HotPatchLoginReport.Report(HotPatchLogReport_1.HotPatchLoginReport.CreateHotPatchLog("update_check_passed", "success")), await d.Complete(), LauncherLog_1.LauncherLog.Info("热更流程执行完毕，开始进入游戏场景"), HotPatchLogReport_1.HotPatchLogReport.ReportLogin(HotPatchLogReport_1.LoginLogEventDefine.Update, "update_success"); p.success = !0; h.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(p), HotPatchLogReport_1.HotPatchLogReport.Report(h), new HotPatchLogReport_1.HotPatchLog);
                                            l = (g.s_step_id = "launcher_hp_check_driver", HotPatchLogReport_1.HotPatchLogReport.Report(g), await HotPatch.wSr(o), "Android" !== n && "IOS" !== n && "OpenHarmony" !== n || UE.KuroLauncherLibrary.ReloadShaderLibrary(), new HotPatchLogReport_1.HotPatchLog);
                                            s = (l.s_step_id = "launcher_hp_compile_shader", HotPatchLogReport_1.HotPatchLogReport.Report(l), await HotPatch.BSr(o), new HotPatchLogReport_1.HotPatchLog);
                                            t = (s.s_step_id = "launcher_hp_close_view", HotPatchLogReport_1.HotPatchLogReport.Report(s), await o.CloseHotFix(), new HotPatchLogReport_1.HotPatchLog);
                                            P = (t.s_step_id = "launcher_hp_call_finish", HotPatchLogReport_1.HotPatchLogReport.Report(t), u.HadDiskChange || H.HadDiskChange || d.HadOldResCleaned);
                                            L = (LauncherLog_1.LauncherLog.Info("[ExitCode] final summary", ["launcherDiff.HadDiskChange", u.HadDiskChange], ["resourceDiff.HadDiskChange", H.HadDiskChange], ["HadOldResCleaned", d.HadOldResCleaned], ["hasAnyDiskChange", P]), HotPatch.PSr(!0, d, P), new HotPatchLogReport_1.HotPatchLog);
                                            L.s_step_id = "launcher_hp_all_complete", HotPatchLogReport_1.HotPatchLogReport.Report(L), HotFixManager_1.HotFixManager.LoginData && HotPatchLogReport_1.HotPatchLoginReport.ReportGameLoadComplete(HotPatchLogReport_1.HotPatchLoginReport.CreateHotPatchLog("game_load_complete", "success", "game_load_complete", HotFixManager_1.HotFixManager.LoginData.Uid)), PreDownloadManager_1.PreDownloadManager.Get()
                                        }
                                    }
                                    else HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(6, new Map([["eventParams", "update_voice_update_resource_fail"]]))), HotPatchLogReport_1.HotPatchLogReport.ReportLogin(HotPatchLogReport_1.LoginLogEventDefine.Update, "update_failed");
                                    p.success = !1;
                                    p.info = "update game resources failed";
                                    h.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(p), HotPatchLogReport_1.HotPatchLogReport.Report(h)
                                }
                            }
                        }
                        else HotPatchLogReport_1.HotPatchLogReport.ReportLogin(HotPatchLogReport_1.LoginLogEventDefine.Update, "update_failed");
                        p.success = !1;
                        p.info = "update launcher failed";
                        h.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(p), HotPatchLogReport_1.HotPatchLogReport.Report(h), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(6, new Map([["eventParams", "update_launcher_updateResource_failed"]])))
                    }
                }
            }
            else HotPatchLogReport_1.HotPatchLogReport.ReportLogin(HotPatchLogReport_1.LoginLogEventDefine.Update, "update_failed");
            p.success = !1;
            p.info = "get remmote version config failed";
            h.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(p), HotPatchLogReport_1.HotPatchLogReport.Report(h), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(3, new Map([["eventParams", "update_remote_failed"]])))
        }
        else HotPatchLogReport_1.HotPatchLogReport.ReportLogin(HotPatchLogReport_1.LoginLogEventDefine.Update, "update_failed");
        p.success = !1;
        p.info = "get local app version failed";
        h.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(p), HotPatchLogReport_1.HotPatchLogReport.Report(h), HotPatchKuroSdk_1.HotPatchKuroSdk.ReportEvent(SdkReportData_1.HotPatchReportData.CreateData(3, new Map([["eventParams", "update_start_failed"]])))
    }
    static bSr(e, a)
    {
        var t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRHIDeviceName();
        if (a && !t.includes("Adreno")) return e;
        a = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRHIDriverVersion();
        t = a.split("V@");
        let o = "";
        r = e;
        e = (o = 1 < t.length ? t[1] : o).match(/\d+/g);
        return e && 0 < e.length && (r = parseInt(e[0])), LauncherLog_1.LauncherLog.Info("", ["DriverVersion", a], ["glVersion", r]), r
    }
    static async rga(e, a; t = !1)
    {
        var o, r;
        i = new HotPatchLogReport_1.HotPatchLog;
        c = (i.s_step_id = "launcher_hp_check_ios_devive_support",
        {
            success: !0
        });
        return "IOS" !== e ? (c.info = {
            platform: e,
            noHotPatchProcedure: t
        }; i.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(c), HotPatchLogReport_1.HotPatchLogReport.Report(i), !0) : ((o = new Set).add("iPadMini4"), o.add("iPadAir2"); r = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetDeviceProfileProfileName(); c.info = {
            platform: e,
            device: r,
            noHotPatchProcedure: t
        }, LauncherLog_1.LauncherLog.Info("print ios device info.", ["device", r]), o.has(r) ? (c.success = !1; i.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(c), HotPatchLogReport_1.HotPatchLogReport.Report(i), LauncherLog_1.LauncherLog.Info("ios device is not support! app will quit.", ["device", r]), await a.ShowDialog(!1, "HotFixTipsTitle", "MobileChipOutOfVersion", void 0, void 0, "ConfirmText"), AppUtil_1.AppUtil.QuitGame("DeviceSupport"), await a.WaitFrame(), !1) : (i.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(c), HotPatchLogReport_1.HotPatchLogReport.Report(i), !0))
    }
    static async wSr(e)
    {
        var a;
        "Android" === cpp_1.KuroApplication.IniPlatformName() && 0 < (a = HotPatch.bSr(-1, !1)) && a < 378 && await e.ShowDialog(!1, "HotFixTipsTitle", "MobileDriverOutOfVersion", void 0, void 0, "ConfirmText")
    }
    static async BSr(e)
    {
        UE.KuroLauncherLibrary.ResumeCompileShader();
        let a = UE.KuroLauncherLibrary.GetRemainPrecompileShaders();
        if (a <= 0) LauncherLog_1.LauncherLog.Info("precompile shaders remain <= 0", ["remain", a]);
        else
        {
            var t = UE.KuroLauncherLibrary.GetTotalPrecompileShaders();
            if (t < a) LauncherLog_1.LauncherLog.Error("precompile shaders total < remain.", ["remain", a], ["total", t]);
            else
            {
                var o = new HotPatchLogReport_1.HotPatchLog;
                r = (o.s_step_id = "start_show_precompile_shader",
                {
                    remain: a,
                    total: t
                });
                for (o.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(r), HotPatchLogReport_1.HotPatchLogReport.Report(o); e.ShowInfo(!0, void 0), LauncherLog_1.LauncherLog.Info("begin show precompile shaders progress.", ["remain", a], ["total", t]), await e.WaitFrame(15), UE.KuroLauncherLibrary.SetPrecompileShaderBatchMode(NetworkDefine_1.ETsCompileShaderBatchMode.Precompile); 0 < a;)
                {
                    var i = (t - a) / t;
                    c = (100 * i).toFixed(0) + "%";
                    LauncherLog_1.LauncherLog.Debug("precompile shaders progress.", ["remain", a], ["total", t], ["rate", i], ["percent", c]), await e.UpdateProgress(!0, i, "CompilingShader", c), await e.WaitFrame(15);
                    a = UE.KuroLauncherLibrary.GetRemainPrecompileShaders()
                }
                await e.UpdateProgress(!0, 1, "CompilingShader", "100%"), await e.WaitFrame();
                r = new HotPatchLogReport_1.HotPatchLog;
                r.s_step_id = "end_show_precompile_shader", HotPatchLogReport_1.HotPatchLogReport.Report(r)
            }
        }
    }
    static ClearPatch()
    {
        LauncherLog_1.LauncherLog.Info("开始清理补丁！");
        var e;
        a = new HotPatchLogReport_1.HotPatchLog;
        a = (a.s_step_id = "clear_patch_resources", HotPatchLogReport_1.HotPatchLogReport.Report(a), ResPackageInfo_1.ResPackageInfo.LauncherInfo.ClearRecord(), ResPackageInfo_1.ResPackageInfo.ResourceInfo.ClearRecord(), ResPackageInfo_1.ResPackageInfo.GetAllLanguageInfos());
        for (const _ of a) _.ClearRecord();
        for ([, e] of ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo) e.ClearRecord();
        LauncherLog_1.LauncherLog.Info("清理全量包,精简包选择记录"), LauncherPackageStateLib_1.LauncherPackageStateLib.ClearSavedPackageTypes();
        for (const n of ResPackageInfo_1.ResPackageInfo.GetAllTierableBaseInfos())
            for (const h of n.GetAllTierPackageInfos()) h.ClearRecord();
        LauncherLog_1.LauncherLog.Info("清理资源档位选择记录"), LauncherStorageLib_1.LauncherStorageLib.DeleteDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.ResourceQualityTier), LauncherStorageLib_1.LauncherStorageLib.DeleteDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.TargetResourceQualityTier), LauncherStorageLib_1.LauncherStorageLib.DeleteDeviceSavedString(HotPatch.T3S);
        var a = new HotPatchLogReport_1.HotPatchLog;
        t = (a.s_step_id = "clear_patch_check", new Array);
        o = UE.KuroLauncherLibrary.GameSavedDir() + "Resources/" + UE.KuroLauncherLibrary.GetAppVersion();
        r = UE.KuroStaticLibrary.GetFilesRecursive(o, "*", !0, !1);
        i = r.Num();
        for (let e = 0; e < i; e++)
        {
            var c = r.Get(e);
            t.push(c)
        }
        o = LauncherSerialize_1.LauncherJson.Stringify(t);
        a.s_step_result = o, HotPatchLogReport_1.HotPatchLogReport.Report(a);
        a = (0, puerts_1.$ref)(void 0);
        UE.KuroLauncherLibrary.Encrypt(o, a) ? LauncherLog_1.LauncherLog.Info("clear patch!", ["ret", (0, puerts_1.$unref)(a)]) : LauncherLog_1.LauncherLog.Info("clear patch!", ["ret", o]), HotPatch.R3S()
    }
    static R3S(e = !0)
    {
        LauncherProcedure_1.LauncherProcedure.Destroy(), cpp_1.UKuroAnimJsSubsystem.UnregisterUpdateAnimInfoFunction(HotPatch.USr), UE.KuroSqliteLibrary.CloseAllConnections(), UE.KuroPrepareStatementLib.CloseAllConnection(), UE.KuroGameBudgetBlueprintDefine.Clear(), HotFixSceneManager_1.HotFixSceneManager.StopHotPatchBgm(), e && UE.KuroLauncherLibrary.WillClearPatchPaks(), UE.GameplayStatics.OpenLevel(HotPatch.RSr, new UE.FName("/Game/Aki/Map/Launch/Bootstrap"))
    }
    static I3S()
    {
        var a = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSavedString(HotPatch.T3S, "");
        if (a && !(a.length <= 0))
        {
            try
            {
                var e = LauncherSerialize_1.LauncherJson.Parse(a);
                t = [];
                for (const o of e) UE.BlueprintPathsLibrary.DirectoryExists(o) && (LauncherLog_1.LauncherLog.Info("补删旧档位目录", ["dir", o]), UE.KuroLauncherLibrary.DeleteDirectory(o), UE.BlueprintPathsLibrary.DirectoryExists(o)) && t.push(o);
                if (0 < t.length) return LauncherLog_1.LauncherLog.Warn("部分旧档位目录未能删除，保留记录待下次重试", ["count", t.length]), void LauncherStorageLib_1.LauncherStorageLib.SetDeviceSavedString(HotPatch.T3S, LauncherSerialize_1.LauncherJson.Stringify(t))
            }
            catch (e)
            {
                LauncherLog_1.LauncherLog.Error("解析待补删旧档目录记录失败", ["record", a])
            }
            LauncherStorageLib_1.LauncherStorageLib.DeleteDeviceSavedString(HotPatch.T3S)
        }
    }
    static ApplyTierChange(e, a)
    {
        LauncherLog_1.LauncherLog.Info("开始切换资源档位", ["old", e], ["new", a]);
        var t = new HotPatchLogReport_1.HotPatchLog;
        o = (t.s_step_id = "apply_tier_change", HotPatchLogReport_1.HotPatchLogReport.Report(t), []);
        for (const i of ResPackageInfo_1.ResPackageInfo.GetAllTierableBaseInfos())
        {
            var r = i.GetTierPackageInfo(a);
            for (const c of i.GetAllTierPackageInfos()) c !== r && (c.ClearRecord(), o.push(...c.DeleteTierLocalFiles()))
        }
        for (const _ of [LauncherDeviceTierLib_1.ETier.SD, LauncherDeviceTierLib_1.ETier.HD, LauncherDeviceTierLib_1.ETier.UHD]) _ !== a && o.push(VideoResUpdate_1.VideoResUpdate.DeleteTierVideoDir(_));
        0 < o.length && LauncherStorageLib_1.LauncherStorageLib.SetDeviceSavedString(HotPatch.T3S, LauncherSerialize_1.LauncherJson.Stringify(o)), e !== a && HotPatch.B6M(), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.ResourceQualityTier, a), LauncherStorageLib_1.LauncherStorageLib.DeleteDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.TargetResourceQualityTier), HotPatch.R3S(!1)
    }
    static B6M()
    {
        LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadRecord, "") && (LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadRecord, ""), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PreDownloadState, "1"), LauncherLog_1.LauncherLog.Info("切档已重置预下载完成标记，预下载将重新可用"))
    }
}(exports.HotPatch = HotPatch).State = 0;
HotPatch.xSr = new AppPathMisc_1.AppPathMisc;
HotPatch.HotFixSceneManager = new HotFixSceneManager_1.HotFixSceneManager;
HotPatch.KSa = new HotFixGameSettingManager_1.HotFixGameSettingManager;
HotPatch.T3S = "PendingClearTierDirs";
//# sourceMappingURL=HotPatch.js.map
