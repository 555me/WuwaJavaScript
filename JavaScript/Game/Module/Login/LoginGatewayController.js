"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LoginGatewayController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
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
    static async ConnectGateWay(e, o, t) {
        var r = 1 < o.length && (t?.enabled ?? !1) && 0 < (t?.count ?? 0);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 63, "LoginProcedure-登录网关", ["是否开启网关延时检测", r], ["HostCount", o.length], ["GatewayLatencyConfig", t]), r ? this.ConnectGateWayWithDetection(e, o, t) : await this.ConnectGatewayWithoutDetection(e, o)
    }
    static async ConnectGatewayWithoutDetection(t, r) {
        let n = !1;
        e: for (let o = 0; o < 3; ++o)
            for (let e = 0; e < r.length; ++e) {
                var a, i = (a = r[e]).host,
                    [_, g] = this.lXp(i),
                    _ = (i = _, Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 16, "LoginProcedure-连接网关(不开启测速)", ["index", e], ["host", i], ["port", a.port], ["hasHttp", g]), 2 === o && e === r.length - 1);
                if (n = await this.SDp(t, i, a.port, _, !1)) break e
            }
        return n
    }
    static async ConnectGateWayWithDetection(t, e, o) {
        var r = o.count,
            n = o.timeoutMs,
            a = [];
        for (const d of e) {
            var [i] = this.lXp(d.host);
            a.push(new LoginGateWayDetection_1.LoginGateWayDetection(i, d.port, r))
        }
        let _ = !1;
        for (let o = 0; o < 3; ++o) {
            var g = new LoginGateWayDetection_1.LoginGateWayBatchDetection(a, n);
            if (await g.Start(), g.IsTimeOut()) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 63, "LoginProcedure-登录网关,延时检测超时,将进行无检测登录"), _ = await this.ConnectGatewayWithoutDetection(t, e);
            var l = g.PickSuccessAndSortByLatency();
            if (void 0 !== l && 0 < l.length)
                for (let e = 0; e < l.length; ++e) {
                    var L = l[e],
                        s = L.Host,
                        L = L.Port,
                        [c, u] = this.lXp(s),
                        s = c,
                        c = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 63, "LoginProcedure-连接网关(开启测速)", ["index", e], ["host", s], ["port", L], ["hasHttp", u]), 2 === o && e === l.length - 1);
                    if (_ = await this.SDp(t, s, L, c, !0)) return _
                }
        }
        return _
    }
    static lXp(e) {
        return e.startsWith(HTTP_PREFIX_STRING) ? [e.substring(HTTP_PREFIX_STRING.length), !0] : e.startsWith(HTTPS_PREFIX_STRING) ? [e.substring(HTTPS_PREFIX_STRING.length), !0] : [e, !1]
    }
    static async SDp(e, o, t, r, n) {
        ModelManager_1.ModelManager.LoginModel.SetLoginStatus(LoginDefine_1.ELoginStatus.ConvGate), ControllerHolder_1.ControllerHolder.LoginController.LogLoginProcessLink(LoginDefine_1.ELoginStatus.ConvGate), Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "LoginProcedure-登录网关", ["host", o], ["port", t], ["LoginTraceId", ModelManager_1.ModelManager.LoginModel.LoginTraceId]);
        var a = await Net_1.Net.ConnectAsync(o, t, 3e3, 1);
        return 0 !== a ? (r && (ModelManager_1.ModelManager.LoginModel.AddLoginFailCount(), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenConfirmBoxByTextId("ConnectGateWayFail")), Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 30, "LoginProcedure-登录网关失败！", ["result", a], ["token", e], ["host", o], ["port", t]), LoginController_1.LoginController.LogLoginProcessLink(LoginDefine_1.ELoginStatus.ConvRet, Protocol_1.Aki.Protocol.Q4n.Proto_ConvGateTimeout), !1) : (ModelManager_1.ModelManager.LoginModel.SelectedUdpHost = o, ModelManager_1.ModelManager.LoginModel.UdpHostPickByDetection = n, ModelManager_1.ModelManager.LoginModel.SetReconnectInfo(e, o, t), ModelManager_1.ModelManager.LoginModel.SetLoginStatus(LoginDefine_1.ELoginStatus.ConvRet), ControllerHolder_1.ControllerHolder.LoginController.LogLoginProcessLink(LoginDefine_1.ELoginStatus.ConvRet), !0)
    }
}
exports.LoginGatewayController = LoginGatewayController;
//# sourceMappingURL=LoginGatewayController.js.map