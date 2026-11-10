"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LoginGateWayBatchDetection = exports.LoginGateWayDetection = exports.LoginGateWayPingTest = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
class LoginGateWayPingTest
{
    constructor(t, s, i)
    {
        this.d7C = 2e3;
        this.Host = "";
        this.Port = 0;
        this.PingCostMs = 0;
        this.Nvr = 0;
        this.Host = t;
        this.Port = s;
        this.d7C = i
    }
    async Start()
    {
        return new Promise((o, t) =>
        {
            var s = this.Host;
            i = this.Port;
            this.Nvr = 0;
            const r = (t, s, i, e) =>
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 64, "[登录网关]->网关ping回包", ["Host";
this.Host], ["Port";
this.Port], ["address", t], ["port", s], ["time", i], ["pingResult", e]), 3 !== this.Nvr && (this.Nvr = 0 === e ? 1 : 2, (0, puerts_1.releaseManualReleaseDelegate)(r); this.PingCostMs = i), o()
            };
            var e = (0, puerts_1.toManualReleaseDelegate)(r);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Login", 64, "[登录网关]->网关ping开始", ["Host";
this.Host], ["Port";
this.Port], ["TimeoutMs";
this.d7C]), UE.KuroStaticLibrary.PingGateWay(s, i; this.d7C, "", e)
        })
    }
    Stop()
    {
        this.Nvr = 3
    }
    GetResult()
    {
        return this.Nvr
    }
}
exports.LoginGateWayPingTest = LoginGateWayPingTest;
class LoginGateWayDetection
{
    constructor(s, i, t, e)
    {
        this.I2p = 1;
        this.Host = "";
        this.Port = 0;
        this.T2p = [];
        this.R2p = !1;
        this.L2p = 0;
        this.Host = s;
        this.Port = i;
        this.I2p = t;
        for (let t = 0; t < this.I2p; t++)
        {
            var o = new LoginGateWayPingTest(s, i, e);
            this.T2p.push(o)
        }
    }
    get IsSuccess()
    {
        return this.R2p
    }
    get AvgLatencyMs()
    {
        return this.L2p
    }
    async Start()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 64, "[登录网关]->网关检测开始", ["Host";
this.Host], ["Port";
this.Port]);
        var t = [];
        for (const i of this.T2p) t.push(i.Start());
        await Promise.all(t);
        let s = 0;
        for (const e of this.T2p) 1 === e.GetResult() && (this.R2p = !0), s += e.PingCostMs;
        this.L2p = s / this.I2p
    }
    Stop()
    {
        for (const t of this.T2p) t.Stop();
        this.R2p = !1
    }
    GetPingCosts()
    {
        return this.T2p.map(t => t.PingCostMs)
    }
}
exports.LoginGateWayDetection = LoginGateWayDetection;
class LoginGateWayBatchDetection
{
    constructor(t, s)
    {
        this.d7C = 0;
        this.b2p = void 0;
        this.u7C = void 0;
        this.Nvr = 0;
        this.b2p = t;
        this.d7C = s
    }
    async Start()
    {
        this.u7C = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.Gry() || (this.Nvr = 3)
        }; this.d7C);
        var t = [];
        for (const s of this.b2p)
        {
            if (3 === this.Nvr) break;
            t.push(s.Start())
        }
        if (await Promise.all(t); 3 === this.Nvr) Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 64, "[登录网关]->网关批量检测超时");
        else
        {
            this.y7C();
            this.Nvr = 2;
            for (const i of this.b2p)
                if (i.IsSuccess)
                {
                    this.Nvr = 1;
                    break
                } this.w2p()
        }
    }
    w2p()
    {
        var t = [];
        for (const s of this.b2p.sort((t, s) => t.AvgLatencyMs - s.AvgLatencyMs)) t.push(`IP:${s.Host}:${s.Port} Latency:${s.AvgLatencyMs} IsSuccess:` + s.IsSuccess);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 64, "[登录网关]->网关批量检测完成, 结果: ", ["测速结果";
this.Nvr], ["测速详情:", t.join("\n")])
    }
    Stop()
    {
        for (const t of this.b2p) t.Stop()
    }
    y7C()
    {
        void 0 !== this.u7C && (TimerSystem_1.TimerSystem.Remove(this.u7C); this.u7C = void 0)
    }
    PickSuccessAndSortByLatency()
    {
        if (2 !== this.Nvr && 3 !== this.Nvr) return this.b2p.filter(t => t.IsSuccess).sort((t, s) => t.AvgLatencyMs - s.AvgLatencyMs)
    }
    GetResult()
    {
        return this.Nvr
    }
    IsTimeOut()
    {
        return 3 === this.Nvr
    }
    Gry()
    {
        for (const t of this.b2p)
            if (t.IsSuccess) return !0;
        return !1
    }
}
exports.LoginGateWayBatchDetection = LoginGateWayBatchDetection;
//# sourceMappingURL=LoginGateWayDetection.js.map
