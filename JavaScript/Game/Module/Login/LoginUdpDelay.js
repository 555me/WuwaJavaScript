"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LoginUdpDelay = void 0;
const puerts_1 = require("puerts"),
    Log_1 = require("../../../Core/Common/Log"),
    UE = require("ue"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    Http_1 = require("../../../Core/Http/Http"),
    ThinkingAnalyticsReporter_1 = require("../LogReport/ThinkingAnalyticsReporter"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    BaseConfigController_1 = require("../../../Launcher/BaseConfig/BaseConfigController"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    PlatformSdkManagerNew_1 = require("../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    cpp_1 = require("cpp"),
    CLIENT_IP_KEY = "clientIp",
    TEST_PORT = 5500,
    REPORT_KEY = "UDP_PROBE";

function IsIPv4(e) {
    return /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/.test(e)
}

function IsIPv6(e) {
    var o, i, n, r;
    return !!e && !(e.includes(".") || ([r, o] = e.split("::"), 1 < (e.match(/::/g) || []).length) || (i = r ? r.split(":") : [], n = o ? o.split(":") : [], !i.every(e = e => 0 < e.length && /^[0-9a-fA-F]{1,4}$/.test(e))) || !n.every(e)) && (r = i.length + n.length, void 0 === o ? 8 === r : r < 8)
}

function IsDomain(e) {
    return /^(?=.{1,253}$)(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/.test(e)
}

function GetAddressType(e) {
    return (e = e.trim()) ? IsIPv4(e) ? "IPv4" : IsIPv6(e) ? "IPv6" : IsDomain(e) ? "Domain" : "Unknown" : "Unknown"
}
async function GetDomianIp(r) {
    return new Promise(i => {
        const n = (e, o) => {
            0 !== e && Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98, `DNSResolution failed for ${r}, error code: ` + e), i(o), (0, puerts_1.releaseManualReleaseDelegate)(n)
        };
        UE.KuroDNS.DNSResolution(r, new UE.FName(""), (0, puerts_1.toManualReleaseDelegate)(n))
    })
}
async function GetIP(e) {
    return (await Promise.all(e.map(async o => {
        var i = await GetDomianIp(o.ip),
            n = [];
        for (let e = 0; e < i.Num(); e++) n.push({
            first: o.ip,
            second: {
                ip: i.Get(e),
                port: o.port
            }
        });
        return n
    }))).flat()
}
class LoginUdpDelay {
    static async Start() {
        var e = cpp_1.KuroApplication.IniPlatformNameIncludeEditor();
        "Android" !== e && "Windows" !== e ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98, "platform filter: " + e) : Number(UE.KuroLauncherLibrary.GetAppChangeList()) < 6547023 ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98, "changelist filter") : (this.SGg(), await this.vGg(), await this.yGg(), LoginUdpDelay.tWr())
    }
    static async vGg() {
        return new Promise(n => {
            let e;
            var o;
            void 0 === (e = ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() || PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? ModelManager_1.ModelManager.LoginServerModel.GetCurrentSelectServerIp() : ModelManager_1.ModelManager.LoginModel.GetServerIp()) || "" === e ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98, "server ip is undefined"), n()) : (o = e.startsWith("http") ? e + "/api/ping" : `http://${e}:${TEST_PORT}/api/ping`, Http_1.Http.Get(o, new Map([
                ["Content-Type", "application/json"]
            ]), (e, o, i) => {
                e ? (e = JSON.parse(i), LoginUdpDelay.MGg = e[CLIENT_IP_KEY], Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98, "get client ip success")) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98, "get client ip failed, http code: " + o), n()
            }))
        })
    }
    static async yGg() {
        var o = BaseConfigController_1.BaseConfigController.GetCdnReturnConfigInfo();
        if (void 0 === o) Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98, "udp delay config is undefined");
        else {
            let e;
            e = ControllerHolder_1.ControllerHolder.LoginController.IsGlobalSdkLoginMode() ? ModelManager_1.ModelManager.LoginServerModel.CurrentSelectServerData.Region ?? "" : "CN";
            o = o.UdpDelay?.[e];
            if (void 0 === o) Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98, "not found udp delay config for region: " + e);
            else {
                var i = [];
                for (const r of (LoginUdpDelay.EGg = o).Probe) {
                    var n = GetAddressType(r.ip);
                    "IPv4" === n || "IPv6" === n ? LoginUdpDelay.b3g.push({
                        first: r.ip,
                        second: r
                    }) : "Domain" === n ? i.push(r) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98, `invalid udp probe address: ${r.ip}, skip`)
                }
                o = await GetIP(i);
                LoginUdpDelay.b3g.push(...o)
            }
        }
    }
    static SGg() {
        var e = ModelManager_1.ModelManager.LoginModel.GetSdkLoginConfig()?.Uid ?? "";
        LoginUdpDelay.Lgu = e + "_" + UE.KismetGuidLibrary.NewGuid().ToString()
    }
    static IGg(e) {
        e = {
            traceId: LoginUdpDelay.Lgu,
            clientIp: LoginUdpDelay.MGg,
            timestamp: e
        };
        return JSON.stringify(e)
    }
    static tWr() {
        var e;
        void 0 !== LoginUdpDelay.EGg && LoginUdpDelay.EGg.ProbeOpen && (void 0 !== LoginUdpDelay.IRe && (TimerSystem_1.RealTimeTimerSystem.Remove(LoginUdpDelay.IRe), LoginUdpDelay.IRe = void 0), (e = () => {
            for (const n of LoginUdpDelay.b3g) {
                const r = Date.now();
                var e = LoginUdpDelay.IGg(r);
                const a = (e, o) => {
                    var i;
                    e ? (e = Date.now() - r, i = {
                        traceId: LoginUdpDelay.Lgu,
                        clientIp: LoginUdpDelay.MGg,
                        serverIp: n.second.ip,
                        port: n.second.port,
                        cdnCfg: n.first,
                        delay: e
                    }, ThinkingAnalyticsReporter_1.ThinkingAnalyticsReporter.Report(REPORT_KEY, JSON.stringify(i)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98, `udp delay ip: ${n.second.ip}, ${e} ms, cdn config: ${n.first}, traceId: ` + LoginUdpDelay.Lgu)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98, `udp delay failed, msg: ${o}, ip: ${n.second.ip}, cdn config: ` + n.first), (0, puerts_1.releaseManualReleaseDelegate)(a)
                };
                var o = (0, puerts_1.toManualReleaseDelegate)(a);
                UE.KuroUdp.SendUdpMessage(n.second.ip, n.second.port, e, 512, o)
            }
        })(), LoginUdpDelay.IRe = TimerSystem_1.RealTimeTimerSystem.Forever(e, 1e3 * LoginUdpDelay.EGg.ProbeInterval, 1, void 0, void 0, !1))
    }
}(exports.LoginUdpDelay = LoginUdpDelay).MGg = "anonymous", LoginUdpDelay.Lgu = "", LoginUdpDelay.b3g = [], LoginUdpDelay.IRe = void 0;
//# sourceMappingURL=LoginUdpDelay.js.map