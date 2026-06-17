"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LauncherNetworkDetectionController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    BaseConfigController_1 = require("../BaseConfig/BaseConfigController"),
    HotPatchLogReport_1 = require("../HotPatchLogReport"),
    LauncherHttp_1 = require("../LauncherHttp"),
    LauncherLog_1 = require("../Util/LauncherLog"),
    LauncherNetworkDetectionPingMgr_1 = require("./LauncherNetworkDetectionPingMgr"),
    TIME_OUT = 2;
class LauncherNetworkDetectionController {
    static SetDetectionConfig(e) {
        if (this.Xic !== e) {
            var r = UE.KuroNetworkDetection.GetDetectionConfig(e.name);
            try {
                var t = JSON.parse(r);
                return LauncherNetworkDetectionController.lAc(e, t, !0) ? (this.Xic = e, this.Yic = t, !0) : !1
            } catch (t) {
                return t instanceof Error ? LauncherLog_1.LauncherLog.Error("网络检测->SetDetectionConfig执行异常", [
                    "loginServersData", e
                ], ["error", t.message], ["detectionConfigJson", r]) : LauncherLog_1.LauncherLog.Error(
                    "网络检测->SetDetectionConfig执行异常", ["loginServersData", e], ["detectionConfigJson", r]), !1
            }
        }
        return !0
    }
    static lAc(t, e, r = !1) {
        var o = e.PingUrl,
            n = e.UdpPort;
        return !(!o || "" === o || !n || n?.length <= 0) || (r && LauncherLog_1.LauncherLog.Error(
            "网络检测->SetDetectionConfig执行异常,检测条目配置缺失", ["loginServersData", t], ["detectionConfig", e], [
                "pingUrl", o
            ], ["udpPortArray", n]), !1)
    }
    static zic() {
        return void 0 !== LauncherNetworkDetectionController.Yic || (LauncherLog_1.LauncherLog.Debug(
            "[网络检测]->没有拉取网络检测配置"), !1)
    }
    static async StartDetection(t) {
        var e = {
            Success: !1
        };
        if (this.zic()) {
            switch (LauncherLog_1.LauncherLog.Debug("[网络检测]->开始检测", ["EntryType", t.Type]), t.Type) {
                case 0:
                    return this.StartProxyDetect();
                case 1:
                    return this.StartDomainDetect();
                case 2:
                    return this.StartPingDetect();
                case 3:
                    return this.StartHttpsDetect();
                case 4:
                    return this.StartUdpDetect();
                case 5:
                    return this.StartTraceRouteDetect()
            }
            LauncherLog_1.LauncherLog.Debug("[网络检测]->没有注册对应的网络检测类型", ["EntryType", t.Type])
        }
        return e
    }
    static StartProxyDetect() {
        var t = UE.KuroNetworkDetection.GetCurrentProxyAddress(),
            e = void 0 === t || "" === t;
        return {
            Success: e,
            Address: t,
            Code: e ? 0 : -1
        }
    }
    static SkipDomainDetect() {
        return !LauncherNetworkDetectionController.Yic.ip?.startsWith("http")
    }
    static async StartDomainDetect() {
        const r = {
            Success: !1
        };
        if (this.SkipDomainDetect()) r.Success = !0;
        else {
            var t = LauncherNetworkDetectionController.Yic.ip;
            if (t) {
                const o = t.replace(/^https?:\/\//, "");
                return new Promise(e => {
                    this.Sfu = t => {
                        this.Sfu && ((0, puerts_1.releaseManualReleaseDelegate)(this.Sfu), r.Code = t, r
                            .Success = 0 === t), e(r)
                    };
                    var t = (0, puerts_1.toManualReleaseDelegate)(this.Sfu);
                    UE.KuroNetworkDetection.ResolveDomainName(o, t)
                })
            }
        }
        return r
    }
    static ForceStopDomainDetect() {
        UE.KuroNetworkDetection.ResolveDomainFinish(), this.Sfu && ((0, puerts_1.releaseManualReleaseDelegate)(this
            .Sfu), this.Sfu = void 0)
    }
    static async StartPingDetect() {
        var t = {
                Success: !1
            },
            e = LauncherNetworkDetectionController.Yic.PingUrl;
        return e && (t.Result = await LauncherNetworkDetectionPingMgr_1.NetworkDetectionPingMgr.BatchPing(e,
                TIME_OUT, 10), t.Success = t.Result.Loss < 1, t.Code = t.Success ? -1 : void 0,
            LauncherNetworkDetectionController.PingResultCacheForLog = t), t
    }
    static async StartHttpsDetect() {
        var e = {
                Success: !1,
                Results: []
            },
            r = this.Xic.ip + "/api/ping";
        for (let t = 0; t < 3; ++t) {
            var o = await LauncherHttp_1.LauncherHttp.PostAsync(r, "", new Map([
                ["Content-Type", "application/json"]
            ]), TIME_OUT);
            e.Results.push(o), o.Success ? e.Success = !0 : e.Code = o.Code
        }
        return e
    }
    static GetGateWayUdpCheckState() {
        return this.Gng
    }
    static async StartUdpDetect() {
        LauncherLog_1.LauncherLog.Debug("[网络检测]->开始Udp端口检测");
        let t = new Array;
        var e, r = LauncherNetworkDetectionController.Yic.UdpPort;
        return void 0 !== this.LoginNetworkDetectionConfig ? t = this.LoginNetworkDetectionConfig.Hosts : t.push(
                LauncherNetworkDetectionController.Yic.PingUrl), LauncherLog_1.LauncherLog.Debug("[网络检测]->Udp端口检测",
                ["pingUrl", t]), void 0 !== this.LoginNetworkDetectionConfig && 0 < this.LoginNetworkDetectionConfig
            .Hosts.length ? (this.Gng = !0, e = await this.Fng(), this.Gng = !1, this.Nng(), e) : 0 < t.length &&
            r ? await this.Nng() : {
                Success: !1,
                Code: -1
            }
    }
    static SetGateWayCheckInfo(t, e) {
        t && t.Hosts.every(t => void 0 !== t && "" !== t) && (this.LoginNetworkDetectionConfig = t), this.Vng = e,
            LauncherLog_1.LauncherLog.Debug("[网络检测]->设置网关检测信息", ["data", t], ["uid", e])
    }
    static async Fng() {
        return LauncherLog_1.LauncherLog.Debug("[网络检测]->开始网关Udp端口检测"), new Promise(r => {
            const o = {
                Success: !0
            };
            let t = new Array;
            void 0 !== this.LoginNetworkDetectionConfig && (t = this.LoginNetworkDetectionConfig.Hosts,
                LauncherLog_1.LauncherLog.Debug("[网络检测]->网关Udp端口检测", ["urlList", t]));
            var e, n = LauncherNetworkDetectionController.Yic.UdpPort;
            0 < t.length && n ? (LauncherLog_1.LauncherLog.Debug("[网络检测]->网关Udp端口检测", ["urlList", t]), e =
                UE.KismetGuidLibrary.NewGuid()
                .ToString(), e = this.Vng ? this.Vng + "_" + e : "_" + e, this.Hng(t, 0, n, e, (t,
                e) => {
                    o.Success = t, o.Code = e, r(o)
                })) : (o.Success = !1, o.Code = -1, r(o))
        })
    }
    static async Nng() {
        return new Promise(r => {
            const o = {
                Success: !0
            };
            var t = new Array,
                e = (t.push(LauncherNetworkDetectionController.Yic.PingUrl),
                    LauncherNetworkDetectionController.Yic.UdpPort);
            0 < t.length && e ? this.YYf(t, 0, e, (t, e) => {
                o.Success = t, o.Code = e, r(o)
            }) : (o.Success = !1, o.Code = -1, r(o))
        })
    }
    static Hng(r, o, n, i, a) {
        var t = r[o];
        if (t) {
            const s = (t, e) => {
                (0, puerts_1.releaseManualReleaseDelegate)(s), LauncherLog_1.LauncherLog.Debug(
                    "[网络检测]->网关Udp端口检测", ["successCount", t], ["lastError", e]);
                t = 0 < t;
                !t && o < r.length - 1 ? this.Hng(r, o + 1, n, i, a) : a(t, e)
            };
            var e = (0, puerts_1.toManualReleaseDelegate)(s),
                c = UE.NewArray(UE.BuiltinInt);
            for (const u of n) c.Add(u);
            LauncherLog_1.LauncherLog.Info("[网络检测]->网关Udp端口检测", ["url", t], ["payload", i]), UE.KuroNetworkDetection
                .GatewayUdpReachable(t, c, i, e)
        }
    }
    static YYf(o, n, i, a) {
        const c = o[n];
        if (c) {
            const s = (t, e) => {
                (0, puerts_1.releaseManualReleaseDelegate)(s);
                var r = 0 < t;
                LauncherLog_1.LauncherLog.Debug("[网络检测]->UdpPort检测Finish", ["url", c], ["index", n], [
                        "isReachable", r
                    ], ["successCount", t], ["lastError", e]), UE.KuroNetworkDetection.DetectionFinish(r), !r &&
                    n < o.length - 1 ? this.YYf(o, n + 1, i, a) : a(r, e)
            };
            var t = (0, puerts_1.toManualReleaseDelegate)(s),
                e = UE.NewArray(UE.BuiltinInt);
            for (const r of i) e.Add(r);
            LauncherLog_1.LauncherLog.Debug("[网络检测]->UdpPort检测", ["url", c], ["portUeArray", e]), UE
                .KuroNetworkDetection.TestUdpReachable(c, e, t)
        }
    }
    static async StartTraceRouteDetect() {
        return new Promise(e => {
            const r = {
                Success: !0
            };
            let t = this.Xic.LoginUrl;
            void 0 !== this.LoginNetworkDetectionConfig && (t = this.LoginNetworkDetectionConfig.Hosts),
                this.zYf(t, 0, t => {
                    r.Success = t, e(r)
                })
        })
    }
    static zYf(e, r, o) {
        const n = e[r];
        if (n) {
            var t = function (t) {
                if (!t) return "";
                let e = t.trim();
                return (e = (e = e.replace(/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//, ""))
                        .split(/[/?#]/, 1)[0]) ? e = (e = e.replace(/:\d+$/, ""))
                    .replace(/^www\./i, "") : ""
            }(n);
            const a = t => {
                (0, puerts_1.releaseManualReleaseDelegate)(a), !t && r < e.length - 1 ? this.zYf(e, r + 1, o) :
                    (LauncherLog_1.LauncherLog.Debug("[网络检测]->TraceRoute Finish", ["url", n], ["index", r], [
                        "isReachable", t
                    ]), o(t))
            };
            var i = (0, puerts_1.toManualReleaseDelegate)(a);
            (new UE.KuroTraceroute)
            .Traceroute(t, i)
        }
    }
    static IsGlobalPlayer() {
        return "CN" !== BaseConfigController_1.BaseConfigController.GetPublicValue("SdkArea")
    }
    static ReportDetectionLog(t) {
        HotPatchLogReport_1.HotPatchLogReport.ReportNetworkDetection(t)
    }
}(exports.LauncherNetworkDetectionController = LauncherNetworkDetectionController)
.Yic = void 0, LauncherNetworkDetectionController.Xic = void 0, LauncherNetworkDetectionController.Sfu = void 0,
    LauncherNetworkDetectionController.PingResultCacheForLog = void 0, LauncherNetworkDetectionController
    .LoginNetworkDetectionConfig = void 0, LauncherNetworkDetectionController.Vng = void 0,
    LauncherNetworkDetectionController.Gng = !1;
//# sourceMappingURL=LauncherNetworkDetectionController.js.map
