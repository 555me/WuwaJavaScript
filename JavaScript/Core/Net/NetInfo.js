"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NetInfo = void 0;
const PerfSight_1 = require("../PerfSight/PerfSight");
class NetInfo
{

    static get RttMs()
    {

        return NetInfo.iY
    }
    static SetRttMs(t)
    {

        t < NetInfo.iY ? NetInfo.iY = t : NetInfo.iY = .9 * NetInfo.iY + .1 * t, PerfSight_1.PerfSight.IsEnable && PerfSight_1.PerfSight.PostNetworkLatency(t)
    }
    static get LoginTraceId()
    {

        return NetInfo.CEi
    }
    static set LoginTraceId(t)
    {

        NetInfo.CEi = t
    }
    static get Token()
    {

        return NetInfo.svu
    }
    static set Token(t)
    {

        NetInfo.svu = t
    }
    static get UdpHosts()
    {

        return NetInfo.HbC
    }
    static set UdpHosts(t)
    {

        NetInfo.HbC = t
    }
    static get TcpHosts()
    {

        return NetInfo.jbC
    }
    static set TcpHosts(t)
    {

        NetInfo.jbC = t
    }
    static get DeviceId()
    {

        return NetInfo.hvu
    }
    static set DeviceId(t)
    {

        NetInfo.hvu = t
    }
    static get TcpRatio()
    {

        return NetInfo._vu
    }
    static set TcpRatio(t)
    {

        NetInfo._vu = t
    }
    static get TcpRetry()
    {

        return NetInfo.uvu
    }
    static set TcpRetry(t)
    {

        NetInfo.uvu = t
    }
    static get DisableCrc()
    {

        return NetInfo.TGd
    }
    static set DisableCrc(t)
    {

        this.TGd = t
    }
}(exports.NetInfo = NetInfo).iY = 0;
NetInfo.CEi = void 0;
NetInfo.svu = void 0;
NetInfo.HbC = void 0;
NetInfo.jbC = void 0;
NetInfo.hvu = void 0;
NetInfo._vu = 0;
NetInfo.uvu = 0;
NetInfo.TGd = !1;
NetInfo.TcpMaxRetry = 1;
//# sourceMappingURL=NetInfo.js.map
