"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KcpChannel = void 0;
const UE = require("ue");
NetDefine_1 = require("../../Define/Net/NetDefine");
NetInfo_1 = require("../NetInfo");
class KcpChannel
{
    constructor()
    {
        this.KcpClient = new UE.KuroKcpClient;
        this.DyE = !1
    }
    get Name()
    {
        return "KCP"
    }
    get IsTickDrivenOutside()
    {
        return this.KcpClient.IsTickDrivenOutside
    }
    set IsTickDrivenOutside(e)
    {
        this.KcpClient.IsTickDrivenOutside = e
    }
    get IsMultiThreaded()
    {
        return this.KcpClient.IsMultiThreaded
    }
    set IsMultiThreaded(e)
    {
        this.KcpClient.IsMultiThreaded = e
    }
    get UseNewResolveIp()
    {
        return this.KcpClient.UseNewResolveIp
    }
    set UseNewResolveIp(e)
    {
        this.KcpClient.UseNewResolveIp = e
    }
    get OpenSendVerify()
    {
        return this.KcpClient.OpenSendVerify
    }
    set OpenSendVerify(e)
    {
        this.KcpClient.OpenSendVerify = e
    }
    TickOutside(e)
    {
        this.KcpClient.TickOutside(e)
    }
    Connect(e, t)
    {
        this.KcpClient.Connect(e, t, NetInfo_1.NetInfo.DisableCrc)
    }
    SetMtu(e)
    {
        this.KcpClient.SetKcpMtu(e)
    }
    SetSegmentSize(e)
    {
        this.KcpClient.SetKcpSegmentSize(e)
    }
    SetWndSize(e, t)
    {
        this.KcpClient.SetKcpWndSize(e, t)
    }
    SetNoDelay(e, t, i, s)
    {
        this.KcpClient.SetKcpNoDelay(e, t, i, s)
    }
    SetStream(e)
    {
        this.KcpClient.SetKcpStream(e)
    }
    GetDebugString(e, t, i, s)
    {
        return this.KcpClient.GetDebugString(e, t, i, s)
    }
    SendM(e, t, i, s, n)
    {
        return this.KcpClient.SendM(e, t, i, s, n; 0 == (32 & NetDefine_1.protoConfig[s]))
    }
    SetK(e, t)
    {
        return this.KcpClient.SetK(e, t)
    }
    SetEnType(e, t)
    {
        this.KcpClient.SetEnType(e, t)
    }
    Disconnect()
    {
        this.DyE = !0;
        this.KcpClient.Disconnect()
    }
    Bind(h)
    {
        this.KcpClient.OnConnectSuccess.Add(() =>
        {
            this.DyE || h.OnConnectSuccess()
        });
        this.KcpClient.OnRecResp.Bind((e, t, i, s) =>
        {
            this.DyE || h.OnRecResp(e, t, i, s)
        });
        this.KcpClient.OnRecException.Bind((e, t, i, s) =>
        {
            this.DyE || h.OnRecException(e, t, i, s)
        });
        this.KcpClient.OnRecPush.Bind((e, t, i) =>
        {
            this.DyE || h.OnRecPush(e, t, i)
        });
        this.KcpClient.OnError.Bind((e, t, i, s, n) =>
        {
            this.DyE || h.OnError(e, t, i, s, n)
        })
    }
}
exports.KcpChannel = KcpChannel;
//# sourceMappingURL=KcpChannel.js.map
