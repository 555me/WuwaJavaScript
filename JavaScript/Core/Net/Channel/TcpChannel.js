"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TcpChannel = void 0;
const UE = require("ue");
class TcpChannel
{
    constructor()
    {
        this.TcpClient = new UE.KuroTcpClient;
        this.DyE = !1
    }
    get Name()
    {
        return "TCP"
    }
    get IsTickDrivenOutside()
    {
        return this.TcpClient.IsTickDrivenOutside
    }
    set IsTickDrivenOutside(e)
    {
        this.TcpClient.IsTickDrivenOutside = e
    }
    get UseNewResolveIp()
    {
        return this.TcpClient.UseNewResolveIp
    }
    set UseNewResolveIp(e)
    {
        this.TcpClient.UseNewResolveIp = e
    }
    get IsMultiThreaded()
    {
        return !1
    }
    set IsMultiThreaded(e)
    {}
    get OpenSendVerify()
    {
        return !1
    }
    set OpenSendVerify(e)
    {}
    TickOutside(e)
    {
        this.TcpClient.TickOutside(e)
    }
    Connect(e, t)
    {
        this.TcpClient.Connect(e, t)
    }
    SetMtu(e)
    {}
    SetSegmentSize(e)
    {}
    SetWndSize(e, t)
    {}
    SetNoDelay(e, t, s, i)
    {}
    SetStream(e)
    {}
    GetDebugString(e, t, s, i)
    {
        return ""
    }
    SendM(e, t, s, i, n)
    {
        return this.TcpClient.SendM(e, t, s, i, n)
    }
    SetK(e, t)
    {
        return this.TcpClient.SetK(e, t)
    }
    SetEnType(e, t)
    {
        this.TcpClient.SetEnType(e, t)
    }
    Disconnect()
    {
        this.DyE = !0;
        this.TcpClient.Disconnect()
    }
    IsConnected()
    {
        return this.TcpClient.IsConnected()
    }
    Bind(n)
    {
        this.TcpClient.OnConnected.Add(() =>
        {
            this.DyE || n.OnTcpConnected()
        });
        this.TcpClient.OnConnectFailed.Add(() =>
        {
            this.DyE || n.OnConnectFailed()
        });
        this.TcpClient.OnRecResp.Bind((e, t, s, i) =>
        {
            this.DyE || n.OnRecResp(e, t, s, i)
        });
        this.TcpClient.OnRecException.Bind((e, t, s, i) =>
        {
            this.DyE || n.OnRecException(e, t, s, i)
        });
        this.TcpClient.OnRecPush.Bind((e, t, s) =>
        {
            this.DyE || n.OnRecPush(e, t, s)
        });
        this.TcpClient.OnRecTcpException.Bind(e =>
        {
            this.DyE || n.OnTcpException(e)
        })
    }
}
exports.TcpChannel = TcpChannel;
//# sourceMappingURL=TcpChannel.js.map
