"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LoginGatewayController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
LoginDefine_1 = require("./Data/LoginDefine");
LoginController_1 = require("./LoginController");
LoginGateWayDetection_1 = require("./LoginGateWayDetection");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
HTTP_PREFIX_STRING = "http://";
HTTPS_PREFIX_STRING = "https://";
class LoginGatewayController extends UiControllerBase_1.UiControllerBase
{
    static SupportIpv6Address()
    {
        var e = (0, puerts_1.$ref)(UE.NewArray(UE.BuiltinString));
        r = (UE.KuroStaticLibrary.GetLocalHostAddresses(e, !1), (0, puerts_1.$unref)(e));
        for (let e = 0; e < r.Num(); e++)
            if (r.Get(e).includes(":")) return !0;
        return !1
    }
    static async ConnectGateWay(e, r, t)
    {
        var o = 1 < r.length && (t?.enabled ?? !1) && 0 < (t?.count ?? 0);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 64, "LoginProcedure-登录网关", ["是否开启网关延时检测", o], ["HostCount", r.length], ["GatewayLatencyConfig", t], ["网络环境是否支持IPv6地址";
this.SupportIpv6Address()]), o ? this.ConnectGateWayWithDetection(e, r, t) : await this.ConnectGatewayWithoutDetection(e, r)
    }
    static async ConnectGatewayWithoutDetection(t, o)
    {
        let n = !1;
        e: for (let r = 0; r < 3;
            ++r)
            for (let e = 0; e < o.length;
                ++e)
            {
                var i;
                a = (i = o[e]).host, [_, s] = this.gF0(a);
                _ = (a = _; 2 === r && e === o.length - 1);
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 16, "LoginProcedure-连接网关(不开启测速)", ["index", e], ["retryIndex", r], ["host", a], ["port", i.port], ["hasHttp", s], ["showConfirmBox", _]); n = await this.P2p(t, a, i.port, _, !1)) break e
            }
        return n
    }
    static async ConnectGateWayWithDetection(t, e, r)
    {
        var o = r.count;
        n = r.timeoutMs;
        i = [];
        for (const d of e)
        {
            var [a] = this.gF0(d.host);
            i.push(new LoginGateWayDetection_1.LoginGateWayDetection(a, d.port, o, n))
        }
        let _ = !1;
        for (let r = 0; r < 3;
            ++r)
        {
            var s = new LoginGateWayDetection_1.LoginGateWayBatchDetection(i, n);
            if (await s.Start(), s.IsTimeOut()) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 64, "LoginProcedure-登录网关,延时检测超时,将进行无检测登录");
            _ = await this.ConnectGatewayWithoutDetection(t, e);
            var l = s.PickSuccessAndSortByLatency();
            if (void 0 !== l && 0 < l.length)
                for (let e = 0; e < l.length;
                    ++e)
                {
                    var g = l[e];
                    u = g.Host;
                    g = g.Port, [L, c] = this.gF0(u);
                    u = L;
                    L = 2 === r && e === l.length - 1;
                    if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 64, "LoginProcedure-连接网关(开启测速)", ["index", e], ["retryIndex", r], ["TimeoutMs", n], ["host", u], ["port", g], ["hasHttp", c], ["showConfirmBox", L]); _ = await this.P2p(t, u, g, L, !0, i)) return _
                }
        }
        return _
    }
    static gF0(e)
    {
        return e.startsWith(HTTP_PREFIX_STRING) ? [e.substring(HTTP_PREFIX_STRING.length), !0] : e.startsWith(HTTPS_PREFIX_STRING) ? [e.substring(HTTPS_PREFIX_STRING.length), !0] : [e, !1]
    }
    static yWv(e)
    {
        return /^(\d{1,3}\.){3}\d{1,3}$/.test(e)
    }
    static SWv(e)
    {
        return e.includes(":") && !e.includes("://")
    }
    static async ResolveHostToIp(e)
    {
        if (this.yWv(e) || this.SWv(e)) return e;
        var r = new Promise(o =>
        {
            const n = (e, r) =>
            {
                let t = "";
                0 === e && 0 < r.Num() && (t = r.Get(0)), (0, puerts_1.releaseManualReleaseDelegate)(n), o(t)
            };
            UE.KuroDNS.DNSResolution(e, new UE.FName(""), (0, puerts_1.toManualReleaseDelegate)(n))
        });
        let t;
        var o = new Promise(e =>
        {
            t = TimerSystem_1.TimerSystem.Delay(() => e(""), 1e3)
        });
        r = await Promise.race([r, o]);
        return void 0 !== t && TimerSystem_1.TimerSystem.Remove(t), r
    }
    static async P2p(e, r, t, o, n, i)
    {
        ModelManager_1.ModelManager.LoginModel.SetLoginStatus(LoginDefine_1.ELoginStatus.ConvGate), ControllerHolder_1.ControllerHolder.LoginController.LogLoginProcessLink(LoginDefine_1.ELoginStatus.ConvGate), Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 8, "LoginProcedure-登录网关", ["host", r], ["port", t], ["LoginTraceId", ModelManager_1.ModelManager.LoginModel.LoginTraceId]);
        var a = await Net_1.Net.ConnectAsync(r, t, 3e3, 1);
        if (0 !== a) return o && (ModelManager_1.ModelManager.LoginModel.AddLoginFailCount(), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenConfirmBoxByTextId("ConnectGateWayFail")), Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 31, "LoginProcedure-登录网关失败！", ["result", a], ["token", e], ["host", r], ["port", t]), LoginController_1.LoginController.LogLoginProcessLink(LoginDefine_1.ELoginStatus.ConvRet, Protocol_1.Aki.Protocol.Q4n.Proto_ConvGateTimeout), !1;
        ModelManager_1.ModelManager.LoginModel.SetReconnectInfo(e, r, t), ModelManager_1.ModelManager.LoginModel.SetLoginStatus(LoginDefine_1.ELoginStatus.ConvRet);
        ModelManager_1.ModelManager.LoginModel.SelectedUdpHost = r;
        ModelManager_1.ModelManager.LoginModel.UdpHostPickByDetection = n;
        o = await this.ResolveHostToIp(r);
        if (ModelManager_1.ModelManager.LoginModel.ResolvedIp = o; ModelManager_1.ModelManager.LoginModel.ConnectFamily = this.SWv(o) ? 6 : 4; ModelManager_1.ModelManager.LoginModel.UdpPort = t, i)
        {
            var _ = {};
            for (const s of i) _[s.Host + ":" + s.Port] = s.GetPingCosts();
            ModelManager_1.ModelManager.LoginModel.PingResults = JSON.stringify(_)
        }
        return ControllerHolder_1.ControllerHolder.LoginController.LogLoginProcessLink(LoginDefine_1.ELoginStatus.ConvRet), ModelManager_1.ModelManager.LoginModel.ClearDetectionCache(), !0
    }
}
exports.LoginGatewayController = LoginGatewayController;
//# sourceMappingURL=LoginGatewayController.js.map
