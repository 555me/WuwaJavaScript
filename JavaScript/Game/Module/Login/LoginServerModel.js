"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.LoginServerModel = exports.RegionAndIpSt = exports.LocalPlayerIpLevelData = exports
    .CurrentRecommendInfo = exports.LoginPlayerInfo = exports.DEFAULTPING = void 0;
const UE = require("ue"),
    Json_1 = require("../../../Core/Common/Json"),
    Log_1 = require("../../../Core/Common/Log"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    BaseConfigController_1 = require("../../../Launcher/BaseConfig/BaseConfigController"),
    PlatformSdkManagerNew_1 = require("../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    LauncherServer_1 = require("../../../Launcher/Server/LauncherServer"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    DEFAULTSERVERREGION = "America",
    SEASERVER = "SEA",
    CNSERVERNAME = "Default";
exports.DEFAULTPING = 9999;
class LoginPlayerInfo extends Json_1.JsonObjBase {
    constructor() {
        super(...arguments), this.Code = 0, this.SdkLoginCode = 0, this.UserId = "", this.UserInfos = void 0,
            this.RecommendRegion = ""
    }
}
exports.LoginPlayerInfo = LoginPlayerInfo;
class UserRegionInfo {
    constructor() {
        this.Region = "", this.Level = 0, this.LastOnlineTime = -0
    }
}
class CurrentRecommendInfo {
    constructor() {
        this.Index = 0, this.Ip = ""
    }
}
exports.CurrentRecommendInfo = CurrentRecommendInfo;
class LocalPlayerIpLevelData {
    constructor() {
        this.Region = "", this.Level = 0
    }
}
exports.LocalPlayerIpLevelData = LocalPlayerIpLevelData;
class RegionAndIpSt {
    constructor() {
        this.Region = "", this.Ip = ""
    }
    Phrase(e, r) {
        this.Region = e, this.Ip = r
    }
}
exports.RegionAndIpSt = RegionAndIpSt;
class LoginServerModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.OnlyRegion = "", this.DEi = new Map, this.REi = new Map, this
            .OnBeginSuggestServerData = void 0, this.CurrentSelectServerData = void 0, this
            .CurrentUiSelectSeverData = void 0, this.Eml = void 0
    }
    GetCurrentSelectPayServerName() {
        let e = BaseConfigController_1.BaseConfigController.GetPublicValue("SdkArea");
        return "CN" !== e && this.CurrentSelectServerData ? (e = this.CurrentSelectServerData.Region, Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Pay", 27, "海外支付区域", ["area", e])) : e = CNSERVERNAME, e =
            StringUtils_1.StringUtils.IsEmpty(e) ? CNSERVERNAME : e
    }
    GetCurrentSelectServerIp() {
        var e;
        return ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() || PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.IsSdkOn ? ControllerHolder_1.ControllerHolder.LoginController
            .IsGlobalSdkLoginMode() ? this.CurrentSelectServerData ? this.CurrentSelectServerData.ip : "" : (e =
                this.GetLoginServersByClientRegion()) && 0 < e.length ? e[0].ip : (Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("Login", 27, "当前没有服务器，请检查CDN配置"), "") : ModelManager_1.ModelManager.LoginModel
            .GetServerIp() ?? ""
    }
    GetCurrentSelectServerRegion() {
        var e;
        return ControllerHolder_1.ControllerHolder.LoginController.IsGlobalSdkLoginMode() ? this
            .CurrentSelectServerData ? this.CurrentSelectServerData.Region : "" : (e = this
                .GetLoginServersByClientRegion()) && 0 < e.length ? e[0].Region : ""
    }
    GetCurrentServerLoginUrl() {
        var e;
        return ControllerHolder_1.ControllerHolder.LoginController.IsGlobalSdkLoginMode() ? this
            .CurrentSelectServerData ? this.CurrentSelectServerData.LoginUrl : [] : (e = this
                .GetLoginServersByClientRegion()) && 0 < e.length ? e[0].LoginUrl : (Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("Login", 21, "当前没有服务器，请检查CDN配置"), [])
    }
    GetCurrentServerLoginUrlByIndex(e) {
        var r = this.GetCurrentServerLoginUrl();
        return r && 0 < r.length ? e < r.length ? r[e] : r[0] : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "Login", 21, "没有可选的LoginUrl"), "")
    }
    GetCurrentSelectServerName() {
        var e;
        return ControllerHolder_1.ControllerHolder.LoginController.IsGlobalSdkLoginMode() ? this
            .CurrentSelectServerData ? this.CurrentSelectServerData.name : "" : (e = this
                .GetLoginServersByClientRegion()) && 0 < e.length ? e[0].name : (Log_1.Log.CheckInfo() && Log_1
                .Log.Info("Login", 27, "当前没有服务器，请检查CDN配置"), "")
    }
    GetCurrentLoginServerId() {
        var e;
        return ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() || PlatformSdkManagerNew_1
            .PlatformSdkManagerNew.IsSdkOn ? ControllerHolder_1.ControllerHolder.LoginController
            .IsGlobalSdkLoginMode() ? this.CurrentSelectServerData ? this.CurrentSelectServerData.id : "0" : (
                e = this.GetLoginServersByClientRegion()) && 0 < e.length ? e[0].id : (Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("Login", 27, "当前没有服务器，请检查CDN配置"), "0") : ModelManager_1.ModelManager.LoginModel
            .GetServerId() ?? ""
    }
    GetLoginServersByClientRegion() {
        if (!this.Eml) {
            var e = BaseConfigController_1.BaseConfigController.GetLoginServers() ?? [],
                r = new Array;
            for (const i of e)("" === this.OnlyRegion || i.Region === this.OnlyRegion) && r.push(i);
            if (PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                .BlockServerArea()) {
                this.Eml = new Array;
                var t, o = PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
                    .GetSdkCountry();
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 27, "锁区", ["currentCountryCode", o]);
                for (const n of r) n.Region && (t = ConfigManager_1.ConfigManager.LoginConfig
                    .GetServerLimitConfig(n.Region)) && o && t.CountryCodes.includes(o) && this.Eml.push(n);
                if (0 === this.Eml.length)
                    for (const a of r)
                        if (a.Region === SEASERVER) {
                            this.Eml.push(a);
                            break
                        }
            } else this.Eml = r
        }
        return this.Eml
    }
    SelectCurrentSelectServerByServerId(e, r) {
        ModelManager_1.ModelManager.LoginModel.SetServerIp(e, 1);
        e = this.GetLoginServersByClientRegion();
        if (e && 0 < e.length)
            for (const t of e)
                if (t.id === r) {
                    this.CurrentSelectServerData = t;
                    break
                } ModelManager_1.ModelManager.LoginModel.SetServerId(r), ModelManager_1.ModelManager.LoginModel
            ?.SetServerName(this.CurrentSelectServerData?.name ?? ""), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "Login", 27, "选择服务器", ["serverId", r])
    }
    IsFirstLogin(e) {
        var r = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
            .SdkLastTimeLoginData);
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 27, "IsFirstLogin", ["IsFirstLogin", r?.get(
            e)], ["sdkId", e]), !r?.has(e)
    }
    LastTimeLoginData(e) {
        var r = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
            .SdkLastTimeLoginData);
        if (r?.has(e)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 27, "LastTimeLoginData", [
            "result?.get(sdkUid).Ip", r?.get(e)
            .Ip
        ], ["sdkId", e], ["result?.get(sdkUid).Region", r?.get(e)
            .Region
        ]), r.get(e)
    }
    SaveFirstLogin(e, r) {
        var t = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
            .SdkLastTimeLoginData);
        const o = new Map;
        t?.forEach((e, r) => {
            o.set(r, e)
        });
        t = new RegionAndIpSt;
        t.Phrase(r.Region, r.ip), o.set(e, t), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1
            .ELocalStorageGlobalKey.SdkLastTimeLoginData, o)
    }
    AddRegionPingValue(e, r) {
        this.REi.set(e, r)
    }
    RefreshIpPing(r, t) {
        var o = Array.from(this.REi.keys()),
            i = o.length;
        for (let e = 0; e < i; e++) o[e].PingUrl === r && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login",
            27, "RefreshIpPing", [o[e].Region, 1e3 * t]), this.REi.set(o[e], 1e3 * t))
    }
    GetPlayerLoginInfo(e) {
        return this.DEi.get(e)
    }
    SetPlayerLoginInfo(e, r) {
        this.DEi.set(e, r)
    }
    oKm(r) {
        var t = Array.from(this.REi.keys()),
            o = t.length;
        for (let e = 0; e < o; e++)
            if (t[e].Region === r.Region) return t[e]
    }
    InitSuggestData(e, r) {
        LauncherServer_1.LauncherServer.CacheSuggestLoginServerData?.get(e) ? (this.CurrentSelectServerData =
            LauncherServer_1.LauncherServer.CacheSuggestLoginServerData.get(e), r(LauncherServer_1
                .LauncherServer.CacheSuggestLoginServerData.get(e)), LauncherServer_1.LauncherServer
            .CacheSuggestLoginServerData.delete(e), this.OnBeginSuggestServerData = this
            .CurrentSelectServerData) : (this.CurrentSelectServerData = void 0, e = this.UEi(e), this
            .CurrentSelectServerData = this.oKm(e), this.OnBeginSuggestServerData = this
            .CurrentSelectServerData, this.OnBeginSuggestServerData || (e = this
                .GetLoginServersByClientRegion()) && 0 < e.length && (this.OnBeginSuggestServerData = e[0],
                this.CurrentSelectServerData = e[0]), r?.(this.CurrentSelectServerData))
    }
    UEi(e) {
        var r = Array.from(this.REi.keys()),
            t = r.length,
            o = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 27, "GetSuggestServerData"), this
                .GetPlayerLoginInfo(e));
        if (!o) return (e = this.LastTimeLoginData(e)) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 27,
            "没有服务器信息拿本地登录信息", ["data", e.Region]), e) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "Login", 27, "没有拿到服务器推荐返回低Ping"), this.AEi(DEFAULTSERVERREGION));
        let i = "";
        if (0 < o.UserInfos.length) {
            let r = o.UserInfos[0].LastOnlineTime;
            i = o.UserInfos[0].Region;
            var n = o.UserInfos.length;
            for (let e = 0; e < n; e++) o.UserInfos[e].LastOnlineTime > r && (i = o.UserInfos[e].Region, r = o
                .UserInfos[e].LastOnlineTime)
        }
        if ("" !== i) {
            var a, e = this.PEi(i);
            if (e) return (a = new RegionAndIpSt)
                .Phrase(e.Region, e.ip), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 27,
                    "recommendRegion", ["recommendRegion", i]), a
        }
        var s = o.RecommendRegion;
        for (let e = 0; e < t; e++)
            if (r[e].Region === s) {
                if (this.xEi()) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 27, "PingHigh", [r[e]
                        .Region, r[e].ip
                    ]), (g = new RegionAndIpSt)
                    .Phrase(r[e].Region, r[e].ip), g;
                var g = this.REi.get(r[e]);
                if (g && 100 < g) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 27,
                    "this.RegionPingMap.get(keys[i]) > 100"), this.AEi(DEFAULTSERVERREGION);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 27, "返回推荐");
                var l = new RegionAndIpSt;
                return l.Phrase(r[e].Region, r[e].ip), l
            } return this.AEi(DEFAULTSERVERREGION)
    }
    PEi(r) {
        var t = Array.from(this.REi.keys()),
            o = t.length;
        for (let e = 0; e < o; e++)
            if (t[e].Region === r) return t[e]
    }
    xEi() {
        var r = Array.from(this.REi.keys()),
            t = r.length;
        for (let e = 0; e < t; e++) {
            var o = this.REi.get(r[e]);
            if (o && o < 100) return !1
        }
        return !0
    }
    AEi(r) {
        var t = Array.from(this.REi.keys()),
            o = t.length;
        let i = exports.DEFAULTPING,
            n = "";
        var a = new RegionAndIpSt;
        for (let e = 0; e < o; e++) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 27, "区域ping", ["ping",
                this.REi.get(t[e])
                .toString()
            ]), i > this.REi.get(t[e]) && (i = this.REi.get(t[e]), a.Phrase(t[e].Region, t[e].ip), Log_1.Log
                .CheckDebug()) && Log_1.Log.Debug("Login", 27, "尝试选择低Ping", [t[e].Region, i]), t[e].Region ===
            r && (n = t[e].ip);
        return StringUtils_1.StringUtils.IsEmpty(a.Ip) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login",
            27, "找不到低ping，用默认服务器"), a.Phrase(r, n)), a
    }
    GetLoginLevel(e, r) {
        var t = this.GetPlayerLoginInfo(e);
        if (t) {
            var o = t.UserInfos?.length ?? 0;
            for (let e = 0; e < o; e++)
                if (t.UserInfos[e]?.Region === r) return t.UserInfos[e].Level;
            return 0
        }
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 27, "找不到ServerLevel", ["region", r]), this
            .wEi(e, r)
    }
    wEi(e, r) {
        var t = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.SdkLevelData);
        if (t?.has(e)) {
            var o = t.get(e),
                i = o.length;
            for (let e = 0; e < i; e++)
                if (o[e].Region === r) return o[e].Level
        }
        return 0
    }
    GetCurrentArea() {
        var e = UE.KuroStaticLibrary.GetCultureRegion()
            .split("-"),
            r = e.length;
        return !(1 < r) || "" === e[r - 1] ? "US" : e[r - 1]
    }
    SaveLocalRegionLevel(e, r, t) {
        var o = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.SdkLevelData);
        const i = new Map;
        o?.forEach((e, r) => {
            i.set(r, e)
        });
        let n = i.get(e);
        var a = (n = n || new Array)
            .length;
        let s = !1;
        for (let e = 0; e < a; e++)
            if (n[e].Region === r) {
                n[e].Level = t, s = !0;
                break
            } s || ((o = new LocalPlayerIpLevelData)
            .Region = r, o.Level = t, n.push(o)), i.set(e, n), LocalStorage_1.LocalStorage.SetGlobal(
            LocalStorageDefine_1.ELocalStorageGlobalKey.SdkLevelData, i)
    }
    SetOnlyRegion(e) {
        this.OnlyRegion = e
    }
    GetIfSetOnlyRegion() {
        return "" !== this.OnlyRegion
    }
}
exports.LoginServerModel = LoginServerModel;
//# sourceMappingURL=LoginServerModel.js.map
