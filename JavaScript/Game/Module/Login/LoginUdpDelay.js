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
    CLIENT_IP_KEY = "clientIp",
    TEST_PORT = 5500,
    REPORT_KEY = "UDP_PROBE";

function IsIPv4(e) {
    return /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/.test(e)
}

function IsIPv6(e) {
    var o, n, i, r;
    return !!e && !(e.includes(".") || ([r, o] = e.split("::"), 1 < (e.match(/::/g) || [])
        .length) || (n = r ? r.split(":") : [], i = o ? o.split(":") : [], !n.every(e = e => 0 < e.length &&
        /^[0-9a-fA-F]{1,4}$/.test(e))) || !i.every(e)) && (r = n.length + i.length, void 0 === o ? 8 === r : r < 8)
}

function IsDomain(e) {
    return /^(?=.{1,253}$)(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/.test(e)
}

function GetAddressType(e) {
    return (e = e.trim()) ? IsIPv4(e) ? "IPv4" : IsIPv6(e) ? "IPv6" : IsDomain(e) ? "Domain" : "Unknown" : "Unknown"
}
async function GetDomianIp(r) {
    return new Promise(n => {
        const i = (e, o) => {
            0 !== e && Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98,
                `DNSResolution failed for ${r}, error code: ` + e), n(o), (0, puerts_1
                .releaseManualReleaseDelegate)(i)
        };
        UE.KuroDNS.DNSResolution(r, new UE.FName(""), (0, puerts_1.toManualReleaseDelegate)(i))
    })
}
async function GetIP(e) {
    return (await Promise.all(e.map(async o => {
            var n = await GetDomianIp(o.ip),
                i = [];
            for (let e = 0; e < n.Num(); e++) i.push({
                first: o.ip,
                second: {
                    ip: n.Get(e),
                    port: o.port,
                    ext: o.ext
                }
            });
            return i
        })))
        .flat()
}
class LoginUdpDelay {
    static async Start() {
        this.dFg(), await this.uFg(), await this.cFg(), LoginUdpDelay.tWr()
    }
    static async uFg() {
        return new Promise(i => {
            let e;
            var o;
            void 0 === (e = ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() ||
                PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? ModelManager_1.ModelManager
                .LoginServerModel.GetCurrentSelectServerIp() : ModelManager_1.ModelManager.LoginModel
                .GetServerIp()) || "" === e ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98,
                "server ip is undefined"), i()) : (o = e.startsWith("http") ? e + "/api/ping" :
                `http://${e}:${TEST_PORT}/api/ping`, Http_1.Http.Get(o, new Map([
                    ["Content-Type", "application/json"]
                ]), (e, o, n) => {
                    e ? (e = JSON.parse(n), LoginUdpDelay.mFg = e[CLIENT_IP_KEY], Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("Login", 98, "get client ip success")) :
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98,
                            "get client ip failed, http code: " + o), i()
                }))
        })
    }
    static async cFg() {
        var o = BaseConfigController_1.BaseConfigController.GetCdnReturnConfigInfo();
        if (void 0 === o) Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98, "udp delay config is undefined");
        else {
            let e;
            e = ControllerHolder_1.ControllerHolder.LoginController.IsGlobalSdkLoginMode() ? ModelManager_1
                .ModelManager.LoginServerModel.CurrentSelectServerData.Region ?? "" : "CN";
            o = o.UdpDelay?.[e];
            if (void 0 === o) Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98,
                "not found udp delay config for region: " + e);
            else {
                var n = [];
                for (const r of (LoginUdpDelay.fFg = o)
                        .Probe) {
                    var i = GetAddressType(r.ip);
                    "IPv4" === i || "IPv6" === i ? LoginUdpDelay.asp.push({
                        first: r.ip,
                        second: r
                    }) : "Domain" === i ? n.push(r) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98,
                        `invalid udp probe address: ${r.ip}, skip`)
                }
                o = await GetIP(n);
                LoginUdpDelay.asp.push(...o)
            }
        }
    }
    static dFg() {
        var e = ModelManager_1.ModelManager.LoginModel.GetSdkLoginConfig()
            ?.Uid ?? "";
        LoginUdpDelay.Lgu = e + "_" + UE.KismetGuidLibrary.NewGuid()
            .ToString()
    }
    static gFg(e) {
        e = {
            traceId: LoginUdpDelay.Lgu,
            clientIp: LoginUdpDelay.mFg,
            timestamp: e
        };
        return JSON.stringify(e)
    }
    static tWr() {
        var e;
        void 0 !== LoginUdpDelay.fFg && LoginUdpDelay.fFg.ProbeOpen && (void 0 !== LoginUdpDelay.IRe && (
            TimerSystem_1.RealTimeTimerSystem.Remove(LoginUdpDelay.IRe), LoginUdpDelay.IRe = void 0), (e =
        () => {
            for (const r of LoginUdpDelay.asp) {
                const a = Date.now();
                var e = LoginUdpDelay.gFg(a);
                const t = (e, o) => {
                    if (e) {
                        var e = Date.now() - a,
                            n = {
                                traceId: LoginUdpDelay.Lgu,
                                clientIp: LoginUdpDelay.mFg,
                                serverIp: r.second.ip,
                                port: r.second.port,
                                cdnCfg: r.first,
                                delay: e
                            };
                        if (void 0 !== r.second.ext)
                            for (const i in r.second.ext) n[i] = r.second.ext[i];
                        ThinkingAnalyticsReporter_1.ThinkingAnalyticsReporter.Report(REPORT_KEY,
                            JSON.stringify(n)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Login",
                            98,
                            `udp delay ip: ${r.second.ip}, ${e} ms, cdn config: ${r.first}, traceId: ` +
                            LoginUdpDelay.Lgu)
                    } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 98,
                        `udp delay failed, msg: ${o}, ip: ${r.second.ip}, cdn config: ` + r
                        .first);
                    (0, puerts_1.releaseManualReleaseDelegate)(t)
                };
                var o = (0, puerts_1.toManualReleaseDelegate)(t);
                UE.KuroUdp.SendUdpMessage(r.second.ip, r.second.port, e, 512, o)
            }
        })(), LoginUdpDelay.IRe = TimerSystem_1.RealTimeTimerSystem.Forever(e, 1e3 * LoginUdpDelay.fFg
            .ProbeInterval, 1, void 0, void 0, !1))
    }
}(exports.LoginUdpDelay = LoginUdpDelay)
.mFg = "anonymous", LoginUdpDelay.Lgu = "", LoginUdpDelay.asp = [], LoginUdpDelay.IRe = void 0;
//# sourceMappingURL=LoginUdpDelay.js.map
