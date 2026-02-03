"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HotPatchLogReport = exports.LoginProcessLink = exports.LoginLogEventDefine = exports.LauncherVersionFirstDownloadTypeLog = exports.LauncherNetworkDetectionResultLog = exports.LauncherNetworkDetectionProgressLog = exports.LauncherNetworkDetectionBaseLog = exports.ResDownloadDeviceStorageState = exports.InitialResDownloadStateLog = exports.AppLinksLog = exports.LoginLogEvent = exports.HotPatchLog = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    BaseConfigController_1 = require("./BaseConfig/BaseConfigController"),
    HotPatchKuroSdk_1 = require("./HotPatchKuroSdk/HotPatchKuroSdk"),
    NetworkDefine_1 = require("./NetworkDefine"),
    ThinkDataLaunchReporter_1 = require("./ThinkDataReport/ThinkDataLaunchReporter"),
    LauncherLog_1 = require("./Util/LauncherLog"),
    LauncherStorageLib_1 = require("./Util/LauncherStorageLib");
class HotPatchLog {
    constructor() {
        this.event_id = "2", this.s_client_version = "", this.event_time = "", this.s_step_id = "", this.client_platform = "", this.net_status = "", this.s_version = "", this.s_device_id = ""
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
        var o, t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(t, UE.KuroPlayerPrefsSystem.StaticClass());
        t?.IsValid() && (o = t.GetString("LoginDeviceId", UE.KismetGuidLibrary.NewGuid().ToString()), t.SetString("LoginDeviceId", o), HotPatchLogReport.FSr = o, LauncherLog_1.LauncherLog.Info("launcher login device id", ["id", o]), t.Save()), HotPatchLogReport.Qre = `${UE.KuroLauncherLibrary.GetAppVersion()}(${BaseConfigController_1.BaseConfigController.GetPackageConfigOrDefault("Changelist")})`, HotPatchLogReport.rwi = cpp_1.KuroApplication.IniPlatformName()
    }
    static get World() {
        return HotPatchLogReport.kSr
    }
    static Init() {}
    static VSr() {
        var t;
        return "Android" === HotPatchLogReport.rwi || "IOS" === HotPatchLogReport.rwi ? (t = UE.KuroLauncherLibrary.GetNetworkConnectionType()) === NetworkDefine_1.ENetworkType.WiFi ? "Wifi" : t === NetworkDefine_1.ENetworkType.Cell ? "Stream" : "Other" : "Windows" === HotPatchLogReport.rwi || "Mac" === HotPatchLogReport.rwi || "Linux" === HotPatchLogReport.rwi ? "Wired" : "Other"
    }
    static Report(t) {
        var o;
        t && (o = new Date, t.device_id = HotPatchLogReport.FSr, t.event_time = Math.round(o.getTime() / 1e3).toString(), t.l_trigger_time = o.getTime(), t.s_version = HotPatchLogReport.Qre, t.net_status = HotPatchLogReport.VSr(), t.client_platform = HotPatchLogReport.rwi, HotPatchKuroSdk_1.HotPatchKuroSdk.CanUseSdk() && t instanceof HotPatchLog && (t.s_device_id = UE.KuroSDKManager.GetBasicInfo().DeviceId, HotPatchLogReport.d5o || (LauncherLog_1.LauncherLog.Info("launcher sdk device id", ["id", t.s_device_id]), HotPatchLogReport.d5o = !0)), t.s_client_version = ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.ClientVersion, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + t.event_id, JSON.stringify(t)))
    }
    static ReportLogin(t, o) {
        var e = new LoginLogEvent;
        e.i_step_id = t.toString(), e.s_step_result = o, e.f_time = UE.GameplayStatics.GetTimeSeconds(HotPatchLogReport.World).toString(), e.event_time = Math.round((new Date).getTime() / 1e3).toString(), e.device_id = HotPatchLogReport.FSr, e.s_tag = HotPatchLogReport.wTt, e.s_client_version = ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.ClientVersion, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + e.event_id, JSON.stringify(e))
    }
    static ReportAppLinksEvent(t, o) {
        var e = new AppLinksLog;
        e.s_step_id = "launch_by_deeplink", e.s_deepvalue = t, e.s_source = o, e.event_time = Math.round((new Date).getTime() / 1e3).toString(), e.device_id = HotPatchLogReport.FSr, e.s_client_version = ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.ClientVersion, e.client_platform = HotPatchLogReport.rwi, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + e.event_id, JSON.stringify(e))
    }
    static ReportInitialResDownloadState(t, o, e, r, i, a) {
        var s = new InitialResDownloadStateLog;
        s.i_download_type = t, s.i_download_time = o, s.i_download_status = e, s.unique_id = r, s.s_trace_id = i, s.i_type = a, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + s.event_id, JSON.stringify(s))
    }
    static ReportResDownloadDeviceStorageState(t, o, e, r, i, a, s) {
        var n = new ResDownloadDeviceStorageState;
        n.i_download_type = t, (n.b_if_storage_alert = o) ? (n.i_required_space = e, n.i_remaining_space = r) : (n.i_required_space = 0, n.i_remaining_space = 0), n.unique_id = i, n.s_trace_id = a, n.i_type = s, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + n.event_id, JSON.stringify(n))
    }
    static ReportNetworkDetection(t) {
        t.device_id = HotPatchLogReport.FSr ?? "", t.s_client_version = ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.ClientVersion, t.client_platform = HotPatchLogReport.rwi, t.event_time = Math.round((new Date).getTime() / 1e3).toString(), ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + t.event_id, JSON.stringify(t) ?? "")
    }
    static ReportVersionFirstDownloadType(t, o, e, r) {
        var i = new LauncherVersionFirstDownloadTypeLog;
        i.i_download_type = t ? 2 : 1, i.i_required_space_add = o, i.i_required_space_all = e, i.i_required_space = r, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + i.event_id, JSON.stringify(i))
    }
    static ReportLoginProcessLink(t, o, e, r, i) {
        var a = new LoginProcessLink;
        a.s_trace_id = t, a.s_user_id = o, a.s_user_name = e, a.s_app_version = UE.KuroLauncherLibrary.GetAppVersion(), a.s_launcher_version = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.LauncherPatchVersion, ""), a.s_resource_version = LauncherStorageLib_1.LauncherStorageLib.GetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.PatchVersion, ""), a.s_client_version = BaseConfigController_1.BaseConfigController.GetVersionString(), a.i_error_code = i, a.s_cpu_info = UE.KuroStaticLibrary.GetDeviceCPU(), a.s_device_id = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRHIDeviceName(), a.s_driver_date = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRHIDriverDate(), HotPatchKuroSdk_1.HotPatchKuroSdk.CanUseSdk() && (a.s_device_id = UE.KuroSDKManager.GetBasicInfo().DeviceId), a.s_command_line = cpp_1.KuroApplication.GetCommandLine(), a.s_login_step = r, ThinkDataLaunchReporter_1.ThinkDataLaunchReporter.Report("c" + a.event_id, JSON.stringify(a))
    }
}(exports.HotPatchLogReport = HotPatchLogReport).wTt = void 0, HotPatchLogReport.FSr = void 0, HotPatchLogReport.Qre = void 0, HotPatchLogReport.rwi = void 0, HotPatchLogReport.kSr = void 0, HotPatchLogReport.d5o = !1;
//# sourceMappingURL=HotPatchLogReport.js.map