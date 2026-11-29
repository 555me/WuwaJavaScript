"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NetChannelContext = void 0;
const KcpChannel_1 = require("./KcpChannel");
TcpChannel_1 = require("./TcpChannel");
KCP_MTU = 1e3;
KCP_HEAD_SIZE = 24;
KCP_WND_RCV = 127;
KCP_SEGMENT_SIZE = (KCP_MTU - KCP_HEAD_SIZE) * KCP_WND_RCV;
KCP_SEND_WINDOW = 256;
KCP_RECEIVE_WINDOW = 256;
KCP_NO_DELAY = 1;
KCP_INTERVAL = 10;
KCP_RESEND = 2;
KCP_NC = 1;
KCP_STREAM = !0;
RSA_ENCRYPT_TYPE = 2;
class NetChannelContext
{
    constructor(t)
    {
        this.AyE = void 0;
        this.UyE = !1;
        this.ByE = !1;
        this.xyE = !0;
        this.kyE = !1;
        this.GyE = t
    }
    get Current()
    {
        return this.AyE
    }
    get IsTickDrivenOutside()
    {
        return this.UyE
    }
    set IsTickDrivenOutside(t)
    {
        this.UyE = t, void 0 !== this.AyE && (this.AyE.IsTickDrivenOutside = t)
    }
    get IsMultiThreaded()
    {
        return this.ByE
    }
    set IsMultiThreaded(t)
    {
        this.ByE = t, void 0 !== this.AyE && (this.AyE.IsMultiThreaded = t)
    }
    get UseNewResolveIp()
    {
        return this.xyE
    }
    set UseNewResolveIp(t)
    {
        this.xyE = t, void 0 !== this.AyE && (this.AyE.UseNewResolveIp = t)
    }
    get OpenSendVerify()
    {
        return this.kyE
    }
    set OpenSendVerify(t)
    {
        this.kyE = t, void 0 !== this.AyE && (this.AyE.OpenSendVerify = t)
    }
    TickOutside(t)
    {
        this.AyE?.TickOutside(t)
    }
    SwitchToKcp()
    {
        this.OyE(new KcpChannel_1.KcpChannel)
    }
    SwitchToTcp()
    {
        this.OyE(new TcpChannel_1.TcpChannel)
    }
    Connect(t, e)
    {
        this.AyE?.Connect(t, e)
    }
    GetDebugString(t, e, i, s)
    {
        var h = this.AyE;
        return void 0 === h ? "" : h.GetDebugString(t, e, i, s)
    }
    SendM(t, e, i, s, h)
    {
        var _ = this.AyE;
        return void 0 !== _ && _.SendM(t, e, i, s, h)
    }
    SetK(t, e)
    {
        var i = this.AyE;
        return void 0 !== i && i.SetK(t, e)
    }
    Disconnect()
    {
        this.AyE?.Disconnect()
    }
    OyE(t)
    {
        this.AyE?.Disconnect();
        this.AyE = t;
        this.qyE(this.AyE);
        this.AyE.Bind(this.GyE)
    }
    qyE(t)
    {
        t.IsTickDrivenOutside = this.UyE;
        t.IsMultiThreaded = this.ByE;
        t.UseNewResolveIp = this.xyE;
        t.OpenSendVerify = this.kyE;
        t.SetMtu(KCP_MTU);
        t.SetSegmentSize(KCP_SEGMENT_SIZE);
        t.SetWndSize(KCP_SEND_WINDOW, KCP_RECEIVE_WINDOW);
        t.SetNoDelay(KCP_NO_DELAY, KCP_INTERVAL, KCP_RESEND, KCP_NC);
        t.SetStream(KCP_STREAM);
        t.SetEnType(RSA_ENCRYPT_TYPE, 111);
        t.SetEnType(RSA_ENCRYPT_TYPE, 112)
    }
}
exports.NetChannelContext = NetChannelContext;
//# sourceMappingURL=NetChannelContext.js.map
