"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LauncherServer = exports.LoginPlayerInfo = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    BaseConfigController_1 = require("../BaseConfig/BaseConfigController"),
    UrlPrefixHttpRequest_1 = require("../Download/UrlPrefixHttpRequest"),
    HotPatchKuroSdk_1 = require("../HotPatchKuroSdk/HotPatchKuroSdk"),
    PlatformSdkManagerNew_1 = require("../Platform/PlatformSdk/PlatformSdkManagerNew"),
    LauncherLog_1 = require("../Util/LauncherLog"),
    LauncherStorageLib_1 = require("../Util/LauncherStorageLib"),
    LauncerServerDefine_1 = require("./LauncerServerDefine");
class LoginPlayerInfo {
    constructor() {
        this.Code = 0, this.SdkLoginCode = 0, this.UserId = "", this.UserInfos = void 0, this.RecommendRegion = ""
    }
}
exports.LoginPlayerInfo = LoginPlayerInfo;
class UserRegionInfo {
    constructor() {
        this.Region = "", this.Level = 0, this.LastOnlineTime = -0
    }
}
class LauncherServer {
    static PingAllRegion() {
        var e;
        HotPatchKuroSdk_1.HotPatchKuroSdk.CanUseSdk() && HotPatchKuroSdk_1.HotPatchKuroSdk.GetIfGlobalSdk() && ((e =
                LauncherServer.GetLoginServersByClientRegion())
            .forEach(e => {
                this.REi.set(e, LauncerServerDefine_1.LauncherServerDefine.DEFAULTPING)
            }), LauncherServer.Pff = 0, LauncherServer.m3t = (0, puerts_1.toManualReleaseDelegate)(
                LauncherServer.D3t), e.forEach(e => {
                LauncherLog_1.LauncherLog.Debug("尝试ping", ["ipAddress", e.PingUrl]), UE.KuroStaticLibrary
                    .IcmpPing(e.PingUrl, LauncerServerDefine_1.LauncherServerDefine.ICMP_TIME_OUT,
                        LauncherServer.m3t)
            }))
    }
    static GetLoginServersByClientRegion() {
        if (!LauncherServer.Eml) {
            var e = BaseConfigController_1.BaseConfigController.GetLoginServers();
            if (PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                .BlockServerArea()) {
                LauncherServer.Eml = new Array;
                var r, t = PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                    .GetSdkCountry();
                LauncherLog_1.LauncherLog.Info("锁区", ["currentCountryCode", t]);
                for (const a of e) a.Region && (r = LauncerServerDefine_1.LauncherServerDefine.GetServerLimitConfig(
                    a.Region)) && t && r.includes(t) && LauncherServer.Eml.push(a);
                if (0 === LauncherServer.Eml.length)
                    for (const i of e)
                        if (i.Region === LauncerServerDefine_1.LauncherServerDefine.SEASERVER) {
                            LauncherServer.Eml.push(i);
                            break
                        }
            } else LauncherServer.Eml = e
        }
        return LauncherServer.Eml
    }
    static RequestLoginPlayerInfo(e, r, t, a, i, n = 0) {
        var o;
        this.Aff.has(e) ? i(this.Aff.get(e)) : (o = this.GetCurrentArea(), (r = LauncherServer.Dff(e, r, t, a, o)) ?
            (LauncherLog_1.LauncherLog.Info("GetLoginPlayerInfo", ["url", r]), this.zrg(e, r, i, n)) : (
                LauncherLog_1.LauncherLog.Info("GetGARUrl is null"), i(void 0)))
    }
    static GetCurrentArea() {
        var e = UE.KuroStaticLibrary.GetCultureRegion()
            .split("-"),
            r = e.length;
        return !(1 < r) || "" === e[r - 1] ? "US" : e[r - 1]
    }
    static async zrg(e, r, t, a) {
        var i = await (0, UrlPrefixHttpRequest_1.httpRequest)(r);
        if (200 === i.Code) return (i = JSON.parse(i.Result)) ? (this.Aff.set(e, i), void t(i)) : void t(void 0);
        3 <= a ? t(void 0) : this.zrg(e, r, t, a + 1)
    }
    static Dff(e, r, t, a, i) {
        var n = BaseConfigController_1.BaseConfigController.GetGARUrl();
        if (n) return n + `/UserRegion/GetUserInfo?loginType=${e}&userId=${r}&token=${a}&area=${i}&userName=` + t
    }
    static RequestSuggestServerData(t, e, r, a) {
        HotPatchKuroSdk_1.HotPatchKuroSdk.GetIfGlobalSdk() ? LauncherServer.RequestLoginPlayerInfo(1, t, e, r,
        e => {
            let r = this.UEi(t, e);
            r || (e = this.GetLoginServersByClientRegion(), LauncherLog_1.LauncherLog.Debug(
                "没有找到推荐服务器，使用默认服务器"), r = e[0]), this.CacheSuggestLoginServerData.set(t, r), a(r)
        }) : (e = this.GetLoginServersByClientRegion()[0], this.CacheSuggestLoginServerData.set(t, e), a(e))
    }
    static UEi(e, r) {
        var t = Array.from(this.REi.keys()),
            a = t.length,
            i = (LauncherLog_1.LauncherLog.Debug("GetSuggestServerData"), r);
        if (!i) return (r = this.xff(e)) ? (LauncherLog_1.LauncherLog.Debug("没有服务器信息拿本地登录信息", ["data", r]), this
            .PEi(r)) : (LauncherLog_1.LauncherLog.Debug("没有拿到服务器推荐返回低Ping"), this.PEi(this.Bff(
            LauncerServerDefine_1.LauncherServerDefine.DEFAULTSERVERREGION)));
        let n = "";
        if (0 < i.UserInfos.length) {
            let r = i.UserInfos[0].LastOnlineTime;
            n = i.UserInfos[0].Region;
            var o = i.UserInfos.length;
            for (let e = 0; e < o; e++) i.UserInfos[e].LastOnlineTime > r && (n = i.UserInfos[e].Region, r = i
                .UserInfos[e].LastOnlineTime)
        }
        if ("" !== n) {
            e = this.PEi(n);
            if (e) return LauncherLog_1.LauncherLog.Debug("recommendRegion", ["recommendRegion", n]), e
        }
        var u = i.RecommendRegion;
        for (let e = 0; e < a; e++)
            if (t[e].Region === u) {
                if (this.xEi()) LauncherLog_1.LauncherLog.Debug("PingHigh", [t[e].Region, t[e].ip]);
                else {
                    var s = this.REi.get(t[e]);
                    if (s && 100 < s) return LauncherLog_1.LauncherLog.Debug(
                        "this.RegionPingMap.get(keys[i]) > 100"), this.PEi(this.Bff(LauncerServerDefine_1
                        .LauncherServerDefine.DEFAULTSERVERREGION));
                    LauncherLog_1.LauncherLog.Debug("返回推荐")
                }
                return t[e]
            } return this.PEi(this.Bff(LauncerServerDefine_1.LauncherServerDefine.DEFAULTSERVERREGION))
    }
    static xff(e) {
        var r = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey
            .SdkLastTimeLoginRegion);
        if (r?.has(e)) return LauncherLog_1.LauncherLog.Debug("LastTimeLoginData", ["sdkId", e], [
            "result?.get(sdkUid).Region", r.get(e)
        ]), r.get(e)
    }
    static SaveLoginRegion(e, r) {
        var t = LauncherStorageLib_1.LauncherStorageLib.GetGlobal(LauncherStorageLib_1.ELauncherStorageGlobalKey
            .SdkLastTimeLoginRegion);
        const a = new Map;
        t?.forEach((e, r) => {
            a.set(r, e)
        }), a.set(e, r), LauncherStorageLib_1.LauncherStorageLib.SetGlobal(LauncherStorageLib_1
            .ELauncherStorageGlobalKey.SdkLastTimeLoginRegion, a)
    }
    static PEi(r) {
        var t = Array.from(this.REi.keys()),
            a = t.length;
        for (let e = 0; e < a; e++)
            if (t[e].Region === r) return t[e]
    }
    static xEi() {
        var r = Array.from(this.REi.keys()),
            t = r.length;
        for (let e = 0; e < t; e++) {
            var a = this.REi.get(r[e]);
            if (a && a < 100) return !1
        }
        return !0
    }
    static Bff(e) {
        var r = Array.from(this.REi.keys()),
            t = r.length;
        let a = LauncerServerDefine_1.LauncherServerDefine.DEFAULTPING,
            i = "";
        for (let e = 0; e < t; e++) LauncherLog_1.LauncherLog.Debug("区域ping", ["ping", this.REi.get(r[e])
            .toString()
        ]), a > this.REi.get(r[e]) && (a = this.REi.get(r[e]), i = r[e].Region, LauncherLog_1.LauncherLog.Debug(
            "尝试选择低Ping", [r[e].Region, a]));
        return "" === i && (LauncherLog_1.LauncherLog.Debug("找不到低ping，用默认服务器"), i = e), i
    }
}
exports.LauncherServer = LauncherServer, (_a = LauncherServer)
    .Aff = new Map, LauncherServer.REi = new Map, LauncherServer.Eml = void 0, LauncherServer.Pff = 0, LauncherServer
    .m3t = void 0, LauncherServer.D3t = (r, t) => {
        var a = Array.from(_a.REi.keys()),
            i = a.length;
        for (let e = 0; e < i; e++)
            if (a[e].PingUrl === r) {
                LauncherLog_1.LauncherLog.Debug("RefreshIpPing", [a[e].Region, 1e3 * t]), _a.REi.set(a[e], 1e3 * t);
                break
            } LauncherServer.Pff++, LauncherServer.Pff === a.length && ((0, puerts_1.releaseManualReleaseDelegate)(
            LauncherServer.D3t), LauncherServer.m3t = void 0), LauncherLog_1.LauncherLog.Debug("IcmpCallBack", [
            "ipAddress", r
        ], ["time", t])
    }, LauncherServer.CacheSuggestLoginServerData = new Map;
//# sourceMappingURL=LauncherServer.js.map
