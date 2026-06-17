"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LoginGatewayController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    LoginDefine_1 = require("./Data/LoginDefine"),
    LoginController_1 = require("./LoginController"),
    LoginGateWayDetection_1 = require("./LoginGateWayDetection"),
    HTTP_PREFIX_STRING = "http://",
    HTTPS_PREFIX_STRING = "https://";
class LoginGatewayController extends UiControllerBase_1.UiControllerBase {
    static SupportIpv6Address() {
        var e = (0, puerts_1.$ref)(UE.NewArray(UE.BuiltinString)),
            o = (UE.KuroStaticLibrary.GetLocalHostAddresses(e, !1), (0, puerts_1.$unref)(e));
        for (let e = 0; e < o.Num(); e++)
            if (o.Get(e)
                .includes(":")) return !0;
        return !1
    }
    static async ConnectGateWay(e, o, r) {
        var t = 1 < o.length && (r?.enabled ?? !1) && 0 < (r?.count ?? 0);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 63, "LoginProcedure-登录网关", ["是否开启网关延时检测", t], [
                "HostCount", o.length
            ], ["GatewayLatencyConfig", r], ["网络环境是否支持IPv6地址", this.SupportIpv6Address()]), t ? this
            .ConnectGateWayWithDetection(e, o, r) : await this.ConnectGatewayWithoutDetection(e, o)
    }
    static async ConnectGatewayWithoutDetection(r, t) {
        let n = !1;
        e: for (let o = 0; o < 3; ++o)
            for (let e = 0; e < t.length; ++e) {
                var i, a = (i = t[e])
                    .host,
                    [_, l] = this.xO0(a),
                    _ = (a = _, 2 === o && e === t.length - 1);
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 16, "LoginProcedure-连接网关(不开启测速)", [
                        "index", e
                    ], ["retryIndex", o], ["host", a], ["port", i.port], ["hasHttp", l], [
                        "showConfirmBox", _
                    ]), n = await this.P2p(r, a, i.port, _, !1)) break e
            }
        return n
    }
    static async ConnectGateWayWithDetection(r, e, o) {
        var t = o.count,
            n = o.timeoutMs,
            i = [];
        for (const d of e) {
            var [a] = this.xO0(d.host);
            i.push(new LoginGateWayDetection_1.LoginGateWayDetection(a, d.port, t, n))
        }
        let _ = !1;
        for (let o = 0; o < 3; ++o) {
            var l = new LoginGateWayDetection_1.LoginGateWayBatchDetection(i, n);
            if (await l.Start(), l.IsTimeOut()) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 63,
                "LoginProcedure-登录网关,延时检测超时,将进行无检测登录"), _ = await this.ConnectGatewayWithoutDetection(r,
                e);
            var g = l.PickSuccessAndSortByLatency();
            if (void 0 !== g && 0 < g.length)
                for (let e = 0; e < g.length; ++e) {
                    var s = g[e],
                        L = s.Host,
                        s = s.Port,
                        [u, c] = this.xO0(L),
                        L = u,
                        u = 2 === o && e === g.length - 1;
                    if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 63, "LoginProcedure-连接网关(开启测速)", [
                            "index", e
                        ], ["retryIndex", o], ["TimeoutMs", n], ["host", L], ["port", s], ["hasHttp", c], [
                            "showConfirmBox", u
                        ]), _ = await this.P2p(r, L, s, u, !0)) return _
                }
        }
        return _
    }
    static xO0(e) {
        return e.startsWith(HTTP_PREFIX_STRING) ? [e.substring(HTTP_PREFIX_STRING.length), !0] : e.startsWith(
            HTTPS_PREFIX_STRING) ? [e.substring(HTTPS_PREFIX_STRING.length), !0] : [e, !1]
    }
    static async P2p(e, o, r, t, n) {
        ModelManager_1.ModelManager.LoginModel.SetLoginStatus(LoginDefine_1.ELoginStatus.ConvGate),
            ControllerHolder_1.ControllerHolder.LoginController.LogLoginProcessLink(LoginDefine_1.ELoginStatus
                .ConvGate), Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "LoginProcedure-登录网关", ["host",
                o
            ], ["port", r], ["LoginTraceId", ModelManager_1.ModelManager.LoginModel.LoginTraceId]);
        var i = await Net_1.Net.ConnectAsync(o, r, 3e3, 1);
        return 0 !== i ? (t && (ModelManager_1.ModelManager.LoginModel.AddLoginFailCount(), ControllerHolder_1
                    .ControllerHolder.ErrorCodeController.OpenConfirmBoxByTextId("ConnectGateWayFail")), Log_1
                .Log.CheckInfo() && Log_1.Log.Info("Login", 30, "LoginProcedure-登录网关失败！", ["result", i], [
                    "token", e
                ], ["host", o], ["port", r]), LoginController_1.LoginController.LogLoginProcessLink(
                    LoginDefine_1.ELoginStatus.ConvRet, Protocol_1.Aki.Protocol.Q4n.Proto_ConvGateTimeout), !1
                ) : (ModelManager_1.ModelManager.LoginModel.SelectedUdpHost = o, ModelManager_1.ModelManager
                .LoginModel.UdpHostPickByDetection = n, ModelManager_1.ModelManager.LoginModel.SetReconnectInfo(
                    e, o, r), ModelManager_1.ModelManager.LoginModel.SetLoginStatus(LoginDefine_1.ELoginStatus
                    .ConvRet), ControllerHolder_1.ControllerHolder.LoginController.LogLoginProcessLink(
                    LoginDefine_1.ELoginStatus.ConvRet), !0)
    }
}
exports.LoginGatewayController = LoginGatewayController;
//# sourceMappingURL=LoginGatewayController.js.map
