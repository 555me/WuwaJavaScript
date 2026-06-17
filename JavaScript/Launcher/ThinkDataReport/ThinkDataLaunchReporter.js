"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.ThinkDataLaunchReporter = exports.CALIBRATE_STOP_TIMER = exports.CALIBRATE_INTERVAL = exports
    .SEND_HTTP_TIMEOUT = exports.MAX_PENDING_LOG = exports.EXIT_WAIT_TIME = exports.ENABLE_KD_ANALYTICS = exports
    .ENABLE_THINKING_ANALYTICS = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    BaseConfigController_1 = require("../BaseConfig/BaseConfigController"),
    BaseConfigModel_1 = require("../BaseConfig/BaseConfigModel"),
    LauncherLog_1 = require("../Util/LauncherLog");
exports.ENABLE_THINKING_ANALYTICS = !0, exports.ENABLE_KD_ANALYTICS = !0, exports.EXIT_WAIT_TIME = 1, exports
    .MAX_PENDING_LOG = 1e3, exports.SEND_HTTP_TIMEOUT = 1e4, exports.CALIBRATE_INTERVAL = 10, exports
    .CALIBRATE_STOP_TIMER = !0;
class RealThinkDataLaunchReporter {
    static InitializeInstance() {
        var e;
        exports.ENABLE_THINKING_ANALYTICS && !BaseConfigController_1.BaseConfigController
            .GetIosAuditFirstDownloadTipWithSkip() && ((e = BaseConfigModel_1.BaseConfigModel.EntryJson?.TDCfg) ? (
                RealThinkDataLaunchReporter.lyr(e?.URL, e?.AppID), RealThinkDataLaunchReporter
                .CalibrateInstanceTime(), LauncherLog_1.LauncherLog.Info("[数数] 启动创建数数实例", ["Url", e?.URL], [
                    "AppID", e?.AppID
                ], ["Index", 0])) : LauncherLog_1.LauncherLog.Error("[数数] CDN下发数据未配置数数上报相关配置，创建上报实例失败！"))
    }
    static lyr(e, a) {
        let t = !1,
            r = void 0,
            o = void 0;
        UE.ThinkingAnalytics.HasInstanceInitialized(0) && (e && (r = UE.ThinkingAnalytics.GetServerUrl(0)) !== e &&
                (t = !0), t = !(!a || (o = UE.ThinkingAnalytics.GetAppId(0)) === a) || t) && UE.ThinkingAnalytics
            .DestroyInstance(0, !1), LauncherLog_1.LauncherLog.Info("[数数] InitializeDefaultInstanceWithUrlAppId", [
                "needRemoveInstance", t
            ], ["oldServerUrl", r], ["oldAppId", o], ["serverUrl", e], ["AppId", a]), e && a ? UE.ThinkingAnalytics
            .InitializeDefaultInsWithURL_Appid(e, a, exports.EXIT_WAIT_TIME, exports.MAX_PENDING_LOG, exports
                .SEND_HTTP_TIMEOUT, !0, exports.CALIBRATE_INTERVAL, exports.CALIBRATE_STOP_TIMER) : UE
            .ThinkingAnalytics.Initialize(), ThinkDataLaunchReporter.ClientVersion = BaseConfigController_1
            .BaseConfigController.GetVersionString(), UE.ThinkingAnalytics.Logout()
    }
    static CalibrateInstanceTime() {
        UE.ThinkingAnalytics.CalibrateTime((0, puerts_1.toManualReleaseDelegate)(RealThinkDataLaunchReporter.uyr))
    }
    static Report(e, a) {
        cpp_1.FThinkingAnalyticsForPuerts.Track(e, a)
    }
}
RealThinkDataLaunchReporter.uyr = e => {
    UE.ThinkingAnalytics.HasInstanceTimeCalibrated(e) || LauncherLog_1.LauncherLog.Info(
        "[数数] 数数上报时间校准失败，可以因为以下问题导致：1.CDN数数上报配置错误；2.网络原因连接不上。")
};
class RealKRDataLaunchReporter {
    static InitializeInstance() {
        var e;
        exports.ENABLE_KD_ANALYTICS && !BaseConfigController_1.BaseConfigController
            .GetIosAuditFirstDownloadTipWithSkip() && ((e = BaseConfigModel_1.BaseConfigModel.EntryJson?.KDCfg) ? (
                RealKRDataLaunchReporter.lyr(e?.URL, e?.AppID), RealKRDataLaunchReporter
            .CalibrateInstanceTime(), LauncherLog_1.LauncherLog.Info("[KuroData] 启动创建KuroData实例", ["Url", e
                    ?.URL], ["AppID", e?.AppID], ["Index", 0])) : LauncherLog_1.LauncherLog.Error(
                "[KuroData] CDN下发数据未配置KuroData上报相关配置，创建上报实例失败！"))
    }
    static lyr(e, a) {
        let t = !1,
            r = void 0,
            o = void 0;
        UE.KuroAnalytics.HasInstanceInitialized(0) && (e && (r = UE.KuroAnalytics.GetServerUrl(0)) !== e && (t = !
                0), t = !(!a || (o = UE.KuroAnalytics.GetAppId(0)) === a) || t) && UE.KuroAnalytics.DestroyInstance(
                0, !1), LauncherLog_1.LauncherLog.Info("[KuroData] InitializeDefaultInstanceWithUrlAppId", [
                "needRemoveInstance", t
            ], ["oldServerUrl", r], ["oldAppId", o], ["serverUrl", e], ["AppId", a]), e && a ? UE.KuroAnalytics
            .InitializeDefaultInsWithURL_Appid(e, a, exports.EXIT_WAIT_TIME, exports.MAX_PENDING_LOG, exports
                .SEND_HTTP_TIMEOUT, !0, exports.CALIBRATE_INTERVAL, exports.CALIBRATE_STOP_TIMER) : UE.KuroAnalytics
            .Initialize(), ThinkDataLaunchReporter.ClientVersion = BaseConfigController_1.BaseConfigController
            .GetVersionString(), UE.KuroAnalytics.Logout()
    }
    static CalibrateInstanceTime() {
        exports.ENABLE_KD_ANALYTICS && UE.KuroAnalytics.CalibrateTime((0, puerts_1.toManualReleaseDelegate)(
            RealKRDataLaunchReporter.uyr))
    }
    static Report(e, a) {
        exports.ENABLE_KD_ANALYTICS && cpp_1.FKuroAnalyticsForPuerts.Track(e, a)
    }
}
RealKRDataLaunchReporter.uyr = e => {
    UE.KuroAnalytics.HasInstanceTimeCalibrated(e) || LauncherLog_1.LauncherLog.Info(
        "[KuroData] KuroData上报时间校准失败，可以因为以下问题导致：1.CDN KuroData上报配置错误；2.网络原因连接不上。")
};
class ThinkDataLaunchReporter {
    static InitializeInstance() {
        RealThinkDataLaunchReporter.InitializeInstance(), RealKRDataLaunchReporter.InitializeInstance()
    }
    static CalibrateInstanceTime() {
        RealThinkDataLaunchReporter.CalibrateInstanceTime(), RealKRDataLaunchReporter.CalibrateInstanceTime()
    }
    static Report(e, a) {
        RealThinkDataLaunchReporter.Report(e, a), RealKRDataLaunchReporter.Report(e, a)
    }
}(exports.ThinkDataLaunchReporter = ThinkDataLaunchReporter)
.ClientVersion = "";
//# sourceMappingURL=ThinkDataLaunchReporter.js.map
