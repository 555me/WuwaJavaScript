"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SdkGameLoadComplete = exports.HotPatchLoginReport = exports.HotPatchLogReport = exports.LoginProcessLink = exports.LoginLogEventDefine = exports.LauncherVersionFirstDownloadTypeLog = exports.LauncherNetworkDetectionResultLog = exports.LauncherNetworkDetectionProgressLog = exports.LauncherNetworkDetectionBaseLog = exports.ResDownloadDeviceStorageState = exports.InitialResDownloadStateLog = exports.AppLinksLog = exports.LoginLogEvent = exports.HotPatchLog = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    BaseConfigController_1 = require("./BaseConfig/BaseConfigController"),
    HotPatchKuroSdk_1 = require("./HotPatchKuroSdk/HotPatchKuroSdk"),
    NetworkDefine_1 = require("./NetworkDefine"),
    ThinkDataLaunchReporter_1 = require("./ThinkDataReport/ThinkDataLaunchReporter"),
    LauncherLog_1 = require("./Util/LauncherLog"),
    LauncherStorageLib_1 = require("./Util/LauncherStorageLib"),
    SdkReportData_1 = require("./HotPatchKuroSdk/SdkReportData"),
    LauncherSdk_1 = require("./HotPatchKuroSdk/LauncherSdk");
class HotPatchLog {
    constructor() {
        this.event_id = "2", this.s_client_version = "", this.event_time = "", this.s_step_id = "", this.client_platform = "", this.net_status = "", this.s_version = "", this.s_device_id = "", this.unique_id = "", this.player_id = ""
    }
}
exports.HotPatchLog = HotPatchLog;
class LoginLogEvent {
    constructor() {
        this.event_id = "12"
    }
}
exports.LoginLogEvent = LoginLogEvent;
class AppLinksLog {
    constructor() {
        this.event_id = "16", this.event_time = "", this.s_step_id = "", this.client_platform = "", this.s_client_version = ""
    }
}
exports.AppLinksLog = AppLinksLog;
class InitialResDownloadStateLog {
    constructor() {
        this.event_id = "1700", this.i_download_type = 0, this.i_download_time = 0, this.i_download_status = 0, this.unique_id = "", this.s_trace_id = "", this.i_type = 0
    }
}
exports.InitialResDownloadStateLog = InitialResDownloadStateLog;
class ResDownloadDeviceStorageState {
    constructor() {
        this.event_id = "1702", this.i_download_type = 0, this.b_if_storage_alert = !1, this.i_required_space = 0, this.i_remaining_space = 0, this.unique_id = "", this.s_trace_id = "", this.i_type = 0
    }
}
exports.ResDownloadDeviceStorageState = ResDownloadDeviceStorageState;
class LauncherNetworkDetectionBaseLog {
    constructor() {
        this.event_id = "1064", this.event_time = "", this.device_id = "", this.s_client_version = "", this.client_platform = ""
    }
}
class LauncherNetworkDetectionProgressLog extends(exports.LauncherNetworkDetectionBaseLog = LauncherNetworkDetectionBaseLog) {
    constructor() {
        super(...arguments), this.event_id = "1065", this.i_type = 0, this.i_cost_time = 0, this.i_result_id = 0
    }
}
exports.LauncherNetworkDetectionProgressLog = LauncherNetworkDetectionProgressLog;
class LauncherNetworkDetectionResultLog extends LauncherNetworkDetectionBaseLog {
    constructor() {
        super(...arguments), this.event_id = "1066", this.f_avg_ping = 0, this.i_cost_time = 0, this.i_pocket_lossrt = 0, this.i_result_id = 0, this.i_type = 0, this.s_trace_id = ""
    }
}
exports.LauncherNetworkDetectionResultLog = LauncherNetworkDetectionResultLog;
class LauncherVersionFirstDownloadTypeLog {
    constructor() {
        this.event_id = "1709", this.i_download_type = 0, this.i_required_space_add = 0, this.i_required_space_all = 0, this.i_required_space = 0
    }
}
exports.LauncherVersionFirstDownloadTypeLog = LauncherVersionFirstDownloadTypeLog;
class LoginLogEventDefine {}(exports.LoginLogEventDefine = LoginLogEventDefine).Splash = 2, LoginLogEventDefine.Update = 3, LoginLogEventDefine.SdkLogin = 5, LoginLogEventDefine.EnterGame = 7;
class LoginProcessLink {
    constructor() {
        this.event_id = "18000", this.s_trace_id = "", this.s_user_id = "", this.s_user_name = "", this.s_login_step = "", this.s_app_version = "", this.s_launcher_version = "", this.s_resource_version = "", this.s_client_version = "", this.i_error_code = 0, this.s_cpu_info = "", this.s_device_info = "", this.s_driver_date = "", this.s_device_id = "", this.s_command_line = ""
    }
}
exports.LoginProcessLink = LoginProcessLink;
class HotPatchLogReport {
    static set World(t) {
        HotPatchLogReport.kSr = t;
        var e, t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(t, UE.KuroPlayerPrefsSystem.StaticClass());
        t?.IsValid() && (e = t.GetString("LoginDeviceId", UE.KismetGuidLibrary.NewGuid().ToString()), t.SetString("LoginDeviceId", e), HotPatchLogReport.hvu = e, LauncherLog_1.LauncherLog.Info("launcher login device id", ["id", e]), t.Save()), HotPatchLogReport.STg = `${UE.KuroLauncherLibrary.GetAppVersion()}(${BaseConfigController_1.BaseConfigController.GetPackageConfigOrDefault("Changelist")})`, HotPatchLogReport.fRh = cpp_1.KuroApplication.IniPlatformName()
    }
    static get World() {
        return HotPatchLogReport.kSr
    }
    static get DeviceId() {
        return this.hvu ?? ""
    }
    static get Platform() {
        return this.fRh ?? ""
    }
    static get Version() {
        return this.STg ?? ""
    }
    static Init() {}
    static VSr() {
        var t;
        return "Android" === HotPatchLogReport.fRh || "IOS" === HotPatchLogReport.fRh ? (t = UE.KuroLauncherLibrary.GetNetworkConnectionType()) === NetworkDefine_1.ENetworkType.WiFi ? "Wifi" : t === NetworkDefine_1.ENetworkType.Cell ? "Stream" : "Other" : "Windows" === HotPatchLogReport.fRh || "Mac" === HotPatchLogReport.fRh || "Linux" === HotPatchLogReport.fRh ? "Wired" : "Other"
    }
    static Report(t) {
        var e;
        t && (e = new Date, t.device_id = HotPatchLogReport.hvu, t.event_time = Math.round(e.getTime() / 1e3).toString(), t.l_trigger_time = e.getTime(), t.s_version = HotPatchLogReport.STg, t.net_status = HotPatchLogReport.VSr(), t.client_platform = HotPatchLogReport.fRh, HotPatchKuroSdk_1.HotPatchKuroSdk.CanUseSdk() && t instanceof HotPatchLog && (t.s_device_id = UE.KuroSDKManager.GetBasicInfo().DeviceId, HotPatchLogReport.d5o || (LauncherLog_1.LauncherLog.Info("launcher sdk device id", ["id", t.s_device_id]), HotPatchLogReport.d5o = !0)), t.s_client_version = ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.ClientVersion, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + t.event_id, JSON.stringify(t)))
    }
    static ReportLogin(t, e) {
        var o = new LoginLogEvent;
        o.i_step_id = t.toString(), o.s_step_result = e, o.f_time = UE.GameplayStatics.GetTimeSeconds(HotPatchLogReport.World).toString(), o.event_time = Math.round((new Date).getTime() / 1e3).toString(), o.device_id = HotPatchLogReport.hvu, o.s_tag = HotPatchLogReport.wTt, o.s_client_version = ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.ClientVersion, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + o.event_id, JSON.stringify(o))
    }
    static ReportAppLinksEvent(t, e) {
        var o = new AppLinksLog;
        o.s_step_id = "launch_by_deeplink", o.s_deepvalue = t, o.s_source = e, o.event_time = Math.round((new Date).getTime() / 1e3).toString(), o.device_id = HotPatchLogReport.hvu, o.s_client_version = ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.ClientVersion, o.client_platform = HotPatchLogReport.fRh, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + o.event_id, JSON.stringify(o))
    }
    static ReportInitialResDownloadState(t, e, o, r, a, i) {
        var s = new InitialResDownloadStateLog;
        s.i_download_type = t, s.i_download_time = e, s.i_download_status = o, s.unique_id = r, s.s_trace_id = a, s.i_type = i, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + s.event_id, JSON.stringify(s))
    }
    static ReportResDownloadDeviceStorageState(t, e, o, r, a, i, s) {
        var n = new ResDownloadDeviceStorageState;
        n.i_download_type = t, (n.b_if_storage_alert = e) ? (n.i_required_space = o, n.i_remaining_space = r) : (n.i_required_space = 0, n.i_remaining_space = 0), n.unique_id = a, n.s_trace_id = i, n.i_type = s, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + n.event_id, JSON.stringify(n))
    }
    static ReportNetworkDetection(t) {
        t.device_id = HotPatchLogReport.hvu ?? "", t.s_client_version = ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.ClientVersion, t.client_platform = HotPatchLogReport.fRh, t.event_time = Math.round((new Date).getTime() / 1e3).toString(), ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + t.event_id, JSON.stringify(t) ?? "")
    }
    static ReportVersionFirstDownloadType(t, e, o, r) {
        var a = new LauncherVersionFirstDownloadTypeLog;
        a.i_download_type = t ? 2 : 1, a.i_required_space_add = e, a.i_required_space_all = o, a.i_required_space = r, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + a.event_id, JSON.stringify(a))
    }
    static ReportLoginProcessLink(t, e, o, r, a) {
        var i = new LoginProcessLink;
        i.s_trace_id = t, i.s_user_id = e, i.s_user_name = o, i.s_app_version = UE.KuroLauncherLibrary.GetAppVersion(), i.s_launcher_version = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.LauncherPatchVersion, ""), i.s_resource_version = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PatchVersion, ""), i.s_client_version = BaseConfigController_1.BaseConfigController.GetVersionString(), i.i_error_code = a, i.s_cpu_info = UE.KuroStaticLibrary.GetDeviceCPU(), i.s_device_id = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRHIDeviceName(), i.s_driver_date = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRHIDriverDate(), HotPatchKuroSdk_1.HotPatchKuroSdk.CanUseSdk() && (i.s_device_id = UE.KuroSDKManager.GetBasicInfo().DeviceId), i.s_command_line = cpp_1.KuroApplication.GetCommandLine(), i.s_login_step = r, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + i.event_id, JSON.stringify(i))
    }
}(exports.HotPatchLogReport = HotPatchLogReport).wTt = void 0, HotPatchLogReport.hvu = void 0, HotPatchLogReport.STg = void 0, HotPatchLogReport.fRh = void 0, HotPatchLogReport.kSr = void 0, HotPatchLogReport.d5o = !1;
class HotPatchLoginReport {
    static HotPatchLogAppendDefaultData(t) {
        t.s_version = HotPatchLogReport.Version, t.client_platform = HotPatchLogReport.Platform, t.s_client_version = ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.ClientVersion, t.device_id = HotPatchLogReport.DeviceId
    }
    static CreateHotPatchLog(t, e, o, r, a, i) {
        var s = new HotPatchLog;
        return s.event_id = t, s.s_step_result = e, s.s_url_prefix = i, s.s_step_id = o ?? t, s.unique_id = r ?? "", s.player_id = a ?? "", HotPatchLoginReport.HotPatchLogAppendDefaultData(s), s
    }
    static GetDataMapFormHotPatchLog(t) {
        return new Map([
            ["event_id", t.event_id],
            ["s_version", t.s_version ?? ""],
            ["s_step_result", t.s_step_result ?? ""],
            ["client_platform", t.client_platform ?? ""],
            ["s_client_version", t.s_client_version ?? ""],
            ["s_url_prefix", t.s_url_prefix ?? ""],
            ["s_step_id", t.s_step_id ?? ""],
            ["device_id", t.device_id ?? ""],
            ["unique_id", t.unique_id ?? ""],
            ["player_id", t.player_id ?? ""]
        ])
    }
    static Report(t) {
        LauncherSdk_1.LauncherSdk.Get().ReportChannelEvent(t)
    }
    static ReportGameLoadComplete(t) {
        var e;
        0 !== LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.GameLoadCompleteFlag, 0) ? LauncherSdk_1.LauncherSdk.Get().ReportChannelEvent(t) : (e = this.GetDataMapFormHotPatchLog(t), e = new SdkGameLoadComplete(e), LauncherSdk_1.LauncherSdk.Get().AdditionReportForSdk(t, e), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.GameLoadCompleteFlag, 1))
    }
}
exports.HotPatchLoginReport = HotPatchLoginReport;
class SdkGameLoadComplete extends SdkReportData_1.SdkReportData {
    GetEventName() {
        return this.IfGlobalSdk ? "game_load_complete" : ""
    }
}
exports.SdkGameLoadComplete = SdkGameLoadComplete;
//# sourceMappingURL=HotPatchLogReport.js.map