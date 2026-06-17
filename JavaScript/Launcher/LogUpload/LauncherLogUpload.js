"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LauncherLogUpload = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    BaseConfigController_1 = require("../BaseConfig/BaseConfigController"),
    NetworkDefine_1 = require("../NetworkDefine"),
    Platform_1 = require("../Platform/Platform"),
    LauncherLog_1 = require("../Util/LauncherLog"),
    AppUtil_1 = require("../Update/AppUtil");
class LauncherLogUpload {
    static Init() {
        AppUtil_1.AppUtil.IsPioneerApp() && (UE.KuroStaticLibrary.ResetHttpMaxFlushTimeSeconds(), this.Yvi = !0), UE
            .KuroTencentCOSLibrary.EnableAuthorization(!1);
        var e = BaseConfigController_1.BaseConfigController.GetCdnReturnConfigInfo()
            ?.LogReport;
        e ? UE.KuroTencentCOSLibrary.SetSendLogConfig("", "", e.name, e.region) : LauncherLog_1.LauncherLog.Error(
                "CDN下发数据未配置腾讯云对象存储相关配置！"), UE.KuroTencentCOSLibrary.SetAdmissibleValue(this.$vi), UE
            .KuroTencentCOSLibrary.SetHandleFunc((0, puerts_1.toManualReleaseDelegate)(this.PreSendFiles), (0,
                puerts_1.toManualReleaseDelegate)(this.PostSended)), this.Yvi && (Platform_1.Platform
                .IsPcOrGamepadPlatform() && UE.KuroTencentCOSLibrary.EnableAutoSendWhenExit(), Platform_1.Platform
                .IsMobilePlatform()) && UE.KuroLauncherLibrary.GetNetworkConnectionType() === NetworkDefine_1
            .ENetworkType.WiFi && UE.KuroTencentCOSLibrary.SendLogToTencentCOS((0, puerts_1.toManualReleaseDelegate)
                (this.Jvi))
    }
    static SetParams(e) {
        this.hAc = e
    }
    static zvi(e) {
        return UE.KuroStaticLibrary.DirectoryExists(e)
    }
    static Zvi() {
        this.eMi();
        let e = "";
        "" !== this.ae && (e = this.ae + "-");
        var a = new Date,
            a = `${a.getFullYear()}.${a.getMonth()+1}.${a.getDate()}-${a.getHours()}.${a.getMinutes()}.` + a
            .getSeconds();
        return "" === this.tMi ? e + a + ".zip" : `${this.tMi}-${e}${a}.zip`
    }
    static SendLog(e) {
        UE.KuroTencentCOSLibrary.SendLogToTencentCOS(e)
    }
    static eMi() {
        let e = "";
        var a;
        this.hAc.Net.IsServerConnected() ? e = this.hAc.PlayerInfoModel.GetId()
            .toString() : void 0 !== (a = this.hAc.LocalStorage.GetRecentlyLoginUid()) && (e = a.toString());
        let t = "0";
        if (this.hAc.KuroSdkController.CanUseSdk()) {
            const e = this.hAc.LoginModel.GetSdkLoginConfigUid();
            t = e ?? "0"
        }
        this.tMi = t + "-" + e, LauncherLog_1.LauncherLog.Info("获取日志上传UID", ["UID", this.tMi])
    }
}
exports.LauncherLogUpload = LauncherLogUpload, (_a = LauncherLogUpload)
    .Yvi = !1, LauncherLogUpload.$vi = 5, LauncherLogUpload.hAc = void 0, LauncherLogUpload.ae = "", LauncherLogUpload
    .iMi = 20, LauncherLogUpload.tMi = "", LauncherLogUpload.oMi = "Logs/Sendedlogs.json", LauncherLogUpload.rMi =
    void 0, LauncherLogUpload.Jvi = (e, a) => {
        5 !== e && 4 !== e || UE.KuroTencentCOSLibrary.SetIsAutoSend(!1)
    }, LauncherLogUpload.PostSended = a => {
        _a.rMi || (_a.rMi = {
            Paths: []
        });
        var t = cpp_1.KuroLoggingLibrary.GetLogFilename(),
            r = a.Num();
        for (let e = 0; e < r; e++) {
            var o = a.Get(e);
            o.endsWith(t) || _a.rMi.Paths.includes(o) || _a.rMi.Paths.push(o)
        }
        UE.KuroStaticLibrary.SaveStringToFile(JSON.stringify(_a.rMi), UE.KuroLauncherLibrary.GameSavedDir() + _a.oMi)
    }, LauncherLogUpload.PreSendFiles = a => {
        var t = UE.NewArray(UE.BuiltinString);
        let r = [];
        var o = a.Num();
        for (let e = 0; e < o; e++) {
            var i = a.Get(e);
            if (!_a.zvi(i)) {
                var s = i.split("/"),
                    s = s[s.length - 1].toLowerCase(),
                    _ = s.split(".");
                let e = void 0;
                1 < _.length && (e = _[_.length - 1]), !s.startsWith("client") || s.startsWith("client_") || !e &&
                    "log" !== e || (s.startsWith("client-") ? r.push(i) : t.Add(i))
            }
        }
        var e, l, p = UE.KuroLauncherLibrary.GameSavedDir() + _a.oMi;
        UE.KuroStaticLibrary.FileExists(p) && (l = (e = "", puerts_1.$ref)(""), UE.KuroStaticLibrary.LoadFileToString(l,
                p), e = (0, puerts_1.$unref)(l), _a.rMi = JSON.parse(e), _a.rMi.Paths = _a.rMi.Paths.filter(e => r
                .includes(e))), r.length > _a.iMi && (r.sort(), r.splice(0, r.length - _a.iMi)), 0 < (r = _a.rMi ? r
                .filter(e => !_a.rMi.Paths.includes(e)) : r)
            .length && (p = /\d{4}.\d{1,2}.\d{1,2}-\d{1,2}.\d{1,2}.\d{1,2}/.exec(r[0])) && 0 < p?.length && (_a.ae = p[
                0]);
        for (const U of r) t.Add(U);
        UE.KuroTencentCOSLibrary.SetFilesToSend(t), UE.KuroTencentCOSLibrary.SetSendLogZipName(_a.Zvi())
    };
//# sourceMappingURL=LauncherLogUpload.js.map
