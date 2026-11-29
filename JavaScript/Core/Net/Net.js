"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Net = exports.CallbackStatus = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../Common/Info");
Log_1 = require("../Common/Log");
Stats_1 = require("../Common/Stats");
Time_1 = require("../Common/Time");
List_1 = require("../Container/List");
Long = require("../Define/Net/long");
NetDefine_1 = require("../Define/Net/NetDefine");
GameBudgetInterfaceController_1 = require("../GameBudgetAllocator/GameBudgetInterfaceController");
TimerSystem_1 = require("../Timer/TimerSystem");
MathUtils_1 = require("../Utils/MathUtils");
StringUtils_1 = require("../Utils/StringUtils");
CsNetParam_1 = require("./CsNetParam");
NetHostInfo_1 = require("./NetHostInfo");
NetInfo_1 = require("./NetInfo");
NetChannelContext_1 = require("./Channel/NetChannelContext");
NetChannelSwitch_1 = require("./NetChannelSwitch");
ENABLE_NET_STAT = !0;
ENABLE_NET_LOG = !0;
ENABLE_HEARTBEAT_LOG = !0;
ENABLE_SYNC_LOG = !0;
ENABLE_MESSAGE_LOG = !1;
s2cEncryptType = {
    [0]: 1,
    2: 0
};
class CallbackStatus
{
    constructor(e)
    {
        this.UserData = void 0;
        this.IsFinished = !0;
        this.t6 = 0;
        this.Ax1 = 0;
        this.Ax1 = e
    }
    get MessageId()
    {
        return this.Ax1
    }
    get IsJobFinished()
    {
        return this.IsFinished
    }
    get CallbackCount()
    {
        return this.t6
    }
    IncrementCount()
    {
        this.t6++
    }
}
exports.CallbackStatus = CallbackStatus;
class CallbackQueueItem
{
    constructor(e, t, N)
    {
        this.B7 = void 0;
        this.DIe = void 0;
        this.dJ = !1;
        this.B7 = e;
        this.DIe = new CallbackStatus(t);
        this.dJ = N
    }
    DoCallback()
    {
        return this.B7?.(this.DIe);
        this.DIe.IsJobFinished
    }
    IsPaused()
    {
        return this.dJ
    }
}
class SendMessageCache
{
    constructor(e, t, N, a, o; i = !1)
    {
        this.RpcId = 0;
        this.SeqNo = 0;
        this.MessageId = void 0;
        this.EncodeMessage = void 0;
        this.Handle = void 0;
        this.SendTimeMs = 0;
        this.TimeoutHandle = void 0;
        this.CallFromCs = !1;
        this.RpcId = e;
        this.SeqNo = t;
        this.MessageId = N;
        this.EncodeMessage = a;
        this.Handle = o;
        this.SendTimeMs = Date.now();
        this.TimeoutHandle = void 0;
        this.CallFromCs = i
    }
    ClearHandle()
    {
        this.Handle = void 0
    }
}
SendMessageCache.NullMessageCache = new SendMessageCache(void 0, void 0, void 0, void 0, void 0);
class Net
{
    static get RttMs()
    {
        return NetInfo_1.NetInfo.RttMs
    }
    static get LastReceiveTimeMs()
    {
        return Net.QK
    }
    static get ChannelContext()
    {
        return Net.FyE
    }
    static get CurrentChannelName()
    {
        return Net.ChannelContext.Current?.Name ?? "KCP"
    }
    static StartReconnecting()
    {
        Net.nha = !0
    }
    static sha()
    {
        Net.nha = !1
    }
    static IsServerConnected()
    {
        return Net.nha || 4 === Net.aha
    }
    static IsFinishLogin()
    {
        return 4 === Net.aha
    }
    static ChangeState1()
    {
        Net.aha = 1
    }
    static hha()
    {
        1 !== Net.aha && Net.lha(2);
        Net.aha = 2
    }
    static DX()
    {
        return 2 <= Net.aha && Net.aha <= 4
    }
    static ChangeStateEnterGame()
    {
        2 !== Net.aha && 3 !== Net.aha && Net.lha(3);
        Net.aha = 3
    }
    static gXa()
    {
        3 !== Net.aha && Net.lha(4);
        Net.aha = 4, Net.sha()
    }
    static IsNotifyCallbackPaused()
    {
        return Net.hul
    }
    static PauseAllNotifyCallback()
    {
        Net.hul = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 31, "暂停消息处理")
    }
    static ResumeAllNotifyCallback()
    {
        Net.hul = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 31, "恢复消息处理")
    }
    static lha(e)
    {
        Log_1.Log.CheckError() && Log_1.Log.Error("Net", 31, "状态切换错误", ["Current", Net.aha], ["Dest", e])
    }
    static SetNetworkErrorHandle(e)
    {
        Net.$K = e
    }
    static SetExceptionHandle(e)
    {
        Net.YK = e
    }
    static SetAddRequestMaskHandle(e)
    {
        Net.JK = e
    }
    static SetRemoveRequestMaskHandle(e)
    {
        Net.zK = e
    }
    static Initialize()
    {
        Net.FyE = new NetChannelContext_1.NetChannelContext(
        {
            OnConnectSuccess: Net.NyE,
            OnConnectFailed: Net.nvu,
            OnTcpConnected: Net.ovu,
            OnTcpException: Net.tvu,
            OnRecResp: Net.iX,
            OnRecException: Net.oX,
            OnRecPush: Net.rX,
            OnError: Net.nX
        }), Net.VyE(0);
        Net.ChannelContext.IsTickDrivenOutside = !0;
        Net.ChannelContext.IsMultiThreaded = !0;
        1 === Info_1.Info.PlatformType && (Net.ChannelContext.UseNewResolveIp = !1), Net.sX.clear();
        var e = (0, puerts_1.$ref)(!1);
        e = (UE.KuroVariableFunctionLibrary.GetBoolValue("DisableCrc", e); NetInfo_1.NetInfo.DisableCrc = (0, puerts_1.$unref)(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 64, "Net force TCP", ["bUseTcpNet", NetChannelSwitch_1.NetChannelSwitch.ForceTcp]); Net.aX = 0; Net.hX = 0; Net.lX = 0; Net.HyE = !1, Info_1.Info.IsBuildShipping || (Net.uX = ENABLE_NET_LOG; Net.cX = ENABLE_NET_STAT; Net.mX = ENABLE_HEARTBEAT_LOG; Net.dX = ENABLE_SYNC_LOG; Net.ChannelContext.OpenSendVerify = !0), Net.CX(NetDefine_1.PushMessageIds, "Net.Push", !0), Net.CX(NetDefine_1.RequestMessageIds, "Net.Request", !1), Net.CX(NetDefine_1.ResponseMessageIds, "Net.Response", !0), Net.CX(NetDefine_1.NotifyMessageIds, "Net.Notify", !0),
        {
            GroupId: new UE.FName("NetOnceTaskGroup"),
            Priority: 100,
            IsEmpty: this.fX,
            Consume: this.pX
        });
        GameBudgetInterfaceController_1.GameBudgetInterfaceController.RegisterOnceTaskCustomGroup(e)
    }
    static Tick(e)
    {
        Net.FyE?.TickOutside(e)
    }
    static InitCanTimerOutMessage(e)
    {
        Net.MX.clear();
        for (const t of e) Net.MX.add(t)
    }
    static ipa()
    {
        return !!Net.rpa && (Net.rpa.DoCallback() && (Net.rpa = void 0), !0)
    }
    static Connect(e, t, N, a, o)
    {
        Net.jyE() ? (Net.Moa = N; Net.Soa = o; Net.Eoa = 0; Net.yoa = e; Net.Ioa = t; Net.Toa = a, Net.Loa()) : (Log_1.Log.CheckError() && Log_1.Log.Error("Net", 8, "已经连接或者正在连接中."), N(3))
    }
    static async ConnectAsync(e, N, a, o)
    {
        return new Promise(t =>
        {
            Net.Connect(e, N; e =>
            {
                t(e)
            }, a, o)
        })
    }
    static Disconnect(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 31, "断开连接", ["Reason", e]), Net.VyE(0), Net.Moa && Net.Doa(2);
        Net.aha = 0 === e ? 5 : 0, 1 !== e && (Net.LX(); Net.aX = 0; Net.hX = 0; Net.HyE = !1, Net.sha())
    }
    static SetDynamicProtoKey(e, t)
    {
        e = s2cEncryptType[e];
        Net.hha();
        Net.ChannelContext.SetK(e, t) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Net", 22, "网络 key 设置失败")
    }
    static GetDownStreamSeqNo()
    {
        return Net.lX
    }
    static GetCachedMessageData(e)
        {
            let t = Net.RX.GetHeadNextNode();
            N = void 0;
            for (; t;)
            {
                if (t.Element?.SeqNo === e)
                {
                    N = t.Element;
                    break
                }
                t = t.Next
            }
            var a, o, i;
            return N ? (a = Net.ChannelContext.GetDebugString(N.EncodeMessage, ";
                    ",N.MessageId,N.SeqNo)??"
                    ")?([a,o,,i]=a.split(";
                    "),[N.MessageId,Number(a),o,i]):[N.MessageId,0,"
                    ","
                    "]:[0,0,"
                    ","
                    "]}static GetUnVerifiedMessageCount(){return Net.RX.Count}static ReconnectSuccessAndReSend(N){Log_1.Log.CheckInfo()&&Log_1.Log.Info("
                    Net ",31,"
                    重连流程, ",["
                    lastReceived ",N]);
                    var e = Date.now(); a = Net.RX.Count;
                    if (0 < a)
                    {
                        let e = Net.RX.GetHeadNextNode();
                        t = !1;
                        for (; e;)
                        {
                            var o = e.Element.SeqNo;
                            if (N <= o)
                            {
                                t = o === N;
                                break
                            }
                            e = e.Next
                        }
                        e && (Net.RX.RemoveNodesBeforeThis(e, t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Net", 31, "重连流程, 清理掉已经被服务器收到的缓存消息", ["beforeCount", a], ["afterCount", Net.RX.Count], ["find SeqNo", e.Element.SeqNo])
                    }
                    if (0 < Net.RX.Count)
                    {
                        let e = 0;
                        t = 0;
                        N = 0;
                        a = Net.RX.GetHeadNextNode();
                        for (; a;)
                        {
                            var i, s;
                            r = a.Element;
                            n = r.MessageId;
                            0 == (3 & NetDefine_1.protoConfig[n]) || 4 != (s = void 0 !== (i = r.RpcId) ? 1 : 4) && !r.Handle || (e++; t = r.SeqNo; N = n, Net.UX(s, r.SeqNo, i, n, r.EncodeMessage));
                            a = a.Next
                        }
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 31, "重连流程, 重发未被服务器确认的消息", ["Count", e], ["lastSeqNo", t], ["lastMsgId", N])
                    }
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 64, "重连流程,", ["消耗时间", Date.now() - e]), Net.gXa()
                }
                static Register(e, N)
                {
                    return Net.sX.has(e) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Net", 1, "网络消息重复注册", ["id", e]), !1) : (Net.sX.set(e, (e, t) =>
                    {
                        N(e, t)
                    }), !0)
                }
                static UnRegister(e)
                {
                    return !!Net.sX.delete(e) || (Log_1.Log.CheckError() && Log_1.Log.Error("Net", 1, "Notify消息未注册", ["id", e]), !1)
                }
                static Send(e, t)
                {
                    Net.AX(e) && Net.PX(4, e, t, void 0, void 0)
                }
                static Call(e, t, N; a = 0; o = !1)
                {
                    var i;
                    !Net.xX(e, o) && Net.AX(e) ? (Net.wX.Start(); i = Net.BX(); t = Net.PX(1, e, t, i, N, o), Net.bX(e, t), 0 < a && Net.qX(a, t.Element); 4 == (4 & NetDefine_1.protoConfig[e]) && (Net.npa.Start(), Net.JK?.(i), Net.npa.Stop()), Net.wX.Stop()) : N(void 0, void 0)
                }
                static CsCall(e, t, N, a)
                {
                    Net.aif.Start();
                    t = NetDefine_1.messageDefine[e].decode(new Uint8Array(t));
                    Net.aif.Stop(), Net.Call(e, t, N, a, !0)
                }
                static async CallAsync(e, t; a = 0)
                {
                    return new Promise(N =>
                    {
                        Net.Call(e, t, (e, t) =>
                        {
                            N(e)
                        }, a)
                    })
                }
                static PX(e, t, N, a, o; i = !1)
                {
                    Net.NX.Start();
                    var s = Net.OX();
                    r = (Net.kX.Start(), NetDefine_1.messageDefine[t].encode(N).finish());
                    o = (Net.kX.Stop(), 30720 < r.length && Log_1.Log.CheckError() && Log_1.Log.Error("Net", 31, "消息过大", ["message", t], ["length", r.length]), new SendMessageCache(a, s, t, r, o, i));
                    i = Net.FX(o);
                    return Net.VX(t) || Net.UX(e, s, a, t, r, N), Net.NX.Stop(), i
                }
                static qX(e, N)
                {
                    const a = N.MessageId;
                    var t;
                    Net.MX.has(a) ? (t = TimerSystem_1.GameplayTimerSystem.Delay(t =>
                    {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 31, "协议超时", ["message", a], ["timeout", e], ["deltaTime", t], ["InverseSelfCenteredTimeDilation", Time_1.Time.InverseSelfCenteredTimeDilation]);
                        t = N.Handle;
                        if (N.ClearHandle(); N.TimeoutHandle = void 0; 4 == (4 & NetDefine_1.protoConfig[a]) && (Net.apa.Start(), Net.zK?.(N.RpcId), Net.apa.Stop()); 8 == (8 & NetDefine_1.protoConfig[a]) && (N.CallFromCs ? Net.Rjf : Net.WX).delete(a), Net.XX.delete(N.RpcId), t)
                        {
                            let e = void 0;
                            try
                            {
                                Net.cX && (e = Net.HX.get(a))?.Start(), t(void 0, void 0)
                            }
                            catch (e)
                            {
                                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Net", 31, "callback执行异常", e, ["requestId", a], ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Net", 31, "callback执行异常", ["requestId", a], ["error", e])
                            }
                            finally
                            {
                                e?.Stop()
                            }
                        }
                    }, e); N.TimeoutHandle = t) : Log_1.Log.CheckError() && Log_1.Log.Error("Net", 31, "该协议未配置可超时", ["message", a])
                }
                static CX(e, t, N)
                {
                    if (Net.uX || Net.cX)
                        for (const i of e)
                        {
                            var a = i;
                            o = t + `.(${a})`;
                            Net.uX && Net.jX.set(a, o), N && Net.cX && (o = Stats_1.Stat.CreateNoFlameGraph(o), Net.HX.set(a, o))
                        }
                }
                static xX(e; t = !1)
                {
                    return !!(t ? Net.Rjf : Net.WX).has(e) && (Log_1.Log.CheckError() && Log_1.Log.Error("Net", 31, "Request重复发送。", ["message", e], ["callFromCs", t]), !0)
                }
                static VyE(e)
                {
                    Net.w5 !== e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Net", 8, "Net connect status changed", ["channel", Net.CurrentChannelName], ["Before", Net.w5], ["After", e]); 0 === (Net.w5 = e)) && Net.ChannelContext.Disconnect()
                }
                static jyE()
                {
                    return 0 === Net.w5
                }
                static $yE(t)
                {
                    Net.IX = TimerSystem_1.GameplayTimerSystem.Delay(e => Net.Doa(t), Net.Toa)
                }
                static Loa()
                {
                    (Net.HyE || NetChannelSwitch_1.NetChannelSwitch.ForceTcp) && Net.StartTcpConnect() || (Net.WyE(), Net.$yE(1), Net.VyE(1), Net.ChannelContext.Connect(Net.yoa, Net.Ioa))
                }
                static _ha(e)
                {
                    return 111 === e || 107 === e
                }
                static VX(e)
                {
                    return !!Net.nha && !Net._ha(e)
                }
                static AX(e)
                {
                    if (5 === Net.aha) return !1;
                    if (Net.nha) return !(107 === e && !Net.DX() && (Log_1.Log.CheckError() && Log_1.Log.Error("Net", 31, "上行协议时机不对，未发送", ["messageId", e]), 1));
                    if (!Net.YX(e) && !Net.DX()) return Log_1.Log.CheckError() && Log_1.Log.Error("Net", 22, "上行协议时机不对，未发送", ["messageId", e]), !1;
                    if (4 !== Net.aha && !(0 == (3 & NetDefine_1.protoConfig[e]))) return Log_1.Log.CheckError() && Log_1.Log.Error("Net", 8, "尚未完成登录流程, 登录流程以外的协议会被丢弃", ["state", Net.aha], ["messageId", e]), !1;
                    return !0
                }
                static BX()
                {
                    return Net.aX < MathUtils_1.MathUtils.Int16Max ? ++Net.aX : (Net.aX = 1, Net.aX)
                }
                static OX()
                {
                    return Net.hX < MathUtils_1.MathUtils.Int32Max ? ++Net.hX : (Net.hX = 1, Net.hX)
                }
                static QX(e)
                {
                    if (0 === e) return !0;
                    var t = Net.lX;
                    let N = t + 1;
                    return (Net.lX = e) === (N = t === MathUtils_1.MathUtils.Int32Max ? 1 : N) || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Net", 31, "下行包序号不对", ["old", t], ["new", e]), !1)
                }
                static FX(e)
                {
                    return Net.uX && ENABLE_MESSAGE_LOG && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Net", 8, "AddMessage", ["SeqNo", e.SeqNo], ["MsgName", Net.jX.get(e.MessageId)]), Net.RX.AddTail(e)
                }
                static bX(e, t)
                {
                    Net.XX.set(t.Element.RpcId, t);
                    8 == (8 & NetDefine_1.protoConfig[e]) && (t.Element.CallFromCs ? Net.Rjf : Net.WX).add(e)
                }
                static spa(e)
                {
                    var t = e.Element;
                    N = t.MessageId;
                    Net.XX.delete(t.RpcId);
                    8 == (8 & NetDefine_1.protoConfig[N]) && (t.CallFromCs ? Net.Rjf : Net.WX).delete(N);
                    105 === N && Net.gXa(), Net._ha(N) || (Net.RX.RemoveNodesBeforeThis(e, !0), Net.uX && ENABLE_MESSAGE_LOG && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Net", 31, "DeleteMessage", ["RpcId", t.RpcId], ["SeqNo", t.SeqNo], ["MsgName", Net.jX.get(N)]))
                }
                static YX(e)
                {
                    return 111 === e
                }
                static IGd(e)
                {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 64, "KcpRecvError", ["ErrorCode", e]), -4 === e && (NetInfo_1.NetInfo.DisableCrc = !0, UE.KuroVariableFunctionLibrary.SetBoolValue("DisableCrc", !0))
                }
                static JX(a, o, e, i; s = void 0)
                {
                    var t, N;
                    r = new Uint8Array(i);
                    r = new Uint8Array(r);
                    Net.QX(o);
                    let n = void 0;
                    _ = void 0;
                    c = void 0;
                    const g = e;
                    let l = void 0;
                    d = !1;
                    u = !1;
                    const L = Date.now();
                    if (Net.QK = L, s ? (n = Net.XX.get(s)) ? (Net.spa(n); t = n.Element; N = L - t.SendTimeMs; l = t.MessageId, NetInfo_1.NetInfo.SetRttMs(N), 300 < N && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Net", 31, "RTT过高", ["requestId", l], ["rpcId", s], ["seqNo", t.SeqNo], ["serverSeqNo", o], ["rtt", N], ["deltaTime", Time_1.Time.DeltaTime], ["callFromCs", t.CallFromCs]); c = t.Handle; d = t.CallFromCs, t.TimeoutHandle && TimerSystem_1.GameplayTimerSystem.Remove(t.TimeoutHandle)) : Log_1.Log.CheckError() && Log_1.Log.Error("Net", 1, "网络 rpc 响应不存在", ["rpcId", s], ["messageId", e]) : ((c = Net.sX.get(g)) || Net.uX && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Net", 1, "网络 notify 响应不存在", ["Id", g], ["Name", Net.jX.get(g)]); u = !0); 3 === a)
                    {
                        const f = `[异常信息:${StringUtils_1.StringUtils.Uint8ArrayToString(r)}]`;
                        h = c;
                        c = () =>
                        {
                            Net.YK?.(s, e, l, n ? NetDefine_1.messageDefine[l].decode(n.Element.EncodeMessage) : void 0, f), Net.qkg(h, d, a, o, g, i, _, void 0)
                        }
                    }
                    else d || (_ = NetDefine_1.messageDefine[g].decode(r)) || Log_1.Log.CheckError() && Log_1.Log.Error("Net", 1, "协议解析异常", ["messageId", g]);
                    _ && Net.uX && Net.ZX(g, o, s, _);
                    var v = e =>
                    {
                        let t = void 0;
                        var N;
                        Net.cX && (t = Net.HX.get(g))?.Start(), Net.uX && 0 === e.CallbackCount && 67 < (N = Date.now() - L) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Net", 31, "callback exceeds limit", ["delay", N], ["msg", Net.jX.get(g)]);
                        try
                        {
                            0 === e.CallbackCount && l && 4 == (4 & NetDefine_1.protoConfig[l]) && (Net.apa.Start(), Net.zK?.(s), Net.apa.Stop()), Net.qkg(c, d, a, o, g, i, _, e)
                        }
                        catch (e)
                        {
                            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Net", 31, "callback执行异常", e, ["messageId", g], ["error", e.message], ["callFromCs", d]) : Log_1.Log.CheckError() && Log_1.Log.Error("Net", 31, "callback执行异常", ["messageId", g], ["error", e], ["callFromCs", d])
                        }
                        finally
                        {
                            e.IncrementCount(), t?.Stop()
                        }
                    };
                    if (Net.UseBudget && !d) this.fIo.AddTail(new CallbackQueueItem(v, g, u));
                    this._ul += u ? 0 : 1;
                    else
                        for (var C = new CallbackStatus(g); v(C), !C.IsJobFinished;);
                    return !0
                }
                static UX(e, t, N, a, o; i = void 0)
                {
                    return Net.uX && (i = i || NetDefine_1.messageDefine[a].decode(o), Net.ZX(a, t, N, i)), Net.ChannelContext.SendM(e, t, N, a, o)
                }
                static LX()
                {
                    Net.WX.clear(), Net.Rjf.clear(), Net.XX.clear(), Net.RX.RemoveAllNodeWithoutHead(), Net.NetEventDispatcher?.CleanNetMessageCaches()
                }
                static ZX(e, t, N, a)
                {
                    var o;
                    (Net.mX || 1650 !== e && 1651 !== e && 20587 !== e) && 26098 !== e && 16536 !== e && 16944 !== e && 17145 !== e && 27255 !== e && 29755 !== e && 22521 !== e && 25841 !== e && 23282 !== e && (Net.dX || 24990 !== e && 20444 !== e && 21304 !== e && 29321 !== e && 18734 !== e && 17430 !== e && 27155 !== e && 21416 !== e && 15423 !== e) && (o = 0 < Object.keys(a).length, Net.uX) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Net", 23, Net.jX.get(e), ["SeqNo", t], ["RpcId", N], ["UpStreamSeqNo", Net.hX], ["DownStream", Net.lX], ["msg", o ? this.tY(a) : ""])
                }
                static tY(e)
                {
                    return JSON.stringify(e, (e, t) => t instanceof Long ? MathUtils_1.MathUtils.LongToBigInt(t).toString() : t)
                }
                static rvu(N)
                {
                    if (!N)
                    {
                        let e = 0;
                        t = 1e4 <= NetInfo_1.NetInfo.TcpRatio;
                        NetInfo_1.NetInfo.TcpRatio < 1e4 && 0 < NetInfo_1.NetInfo.TcpRatio && (e = Math.floor(1e4 * Math.random()); t = e < NetInfo_1.NetInfo.TcpRatio);
                        N = NetInfo_1.NetInfo.TcpRetry >= NetInfo_1.NetInfo.TcpMaxRetry;
                        if (t && !N && Net.StartTcpConnect()) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 64, "Net KCP timeout, switch to TCP by TcpRatio:", ["TcpRatio", NetInfo_1.NetInfo.TcpRatio], ["RandomValue", e], ["RetryCount", Net.Eoa], ["TcpRetry", NetInfo_1.NetInfo.TcpRetry]), !0
                    }
                    return Net.Eoa < Net.Soa && (Net.Eoa++, Net.VyE(0), Net.Loa(), !0)
                }
                static WyE()
                {
                    Net.HyE = !1, Net.ChannelContext.SwitchToKcp()
                }
                static StartTcpConnect()
                {
                    var e, t;
                    return 2 === Net.w5 ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Net", 64, "Net already connected, skip TCP connect"), !1) : void 0 === NetInfo_1.NetInfo.TcpHosts || 0 === NetInfo_1.NetInfo.TcpHosts.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("Net", 64, "Net TCP host list is empty, skip TCP connect"), !1) : (e = NetInfo_1.NetInfo.TcpHosts[0].host; t = NetInfo_1.NetInfo.TcpHosts[0].port, Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 64, "Net TCP connecting:", ["addr", e], ["port", t], ["TcpHosts", (0, NetHostInfo_1.formatNetHostInfos)(NetInfo_1.NetInfo.TcpHosts)], ["LoginTraceId", NetInfo_1.NetInfo.LoginTraceId]), Net.ChannelContext.SwitchToTcp(), Net.VyE(1), Net.$yE(5), Net.ChannelContext.Connect(e, t), ++NetInfo_1.NetInfo.TcpRetry, !0)
                }
                static qkg(e, t, N, a, o, i, s, r)
                {
                    void 0 !== e && (t ? ((t = new CsNetParam_1.CsNetParam).MsgType = N; t.SeqNo = a; t.MessageId = o; t.MessageBuffer = i, e?.(void 0, r, t)) : e?.(s, r))
                }
            }
            exports.Net = Net, (_a = Net).QK = 0;
            Net.UseBudget = !0;
            Net.FyE = void 0;
            Net.HyE = !1;
            Net.Moa = void 0;
            Net.yoa = "";
            Net.Ioa = 0;
            Net.Toa = 0;
            Net.IX = void 0;
            Net.Eoa = 0;
            Net.Soa = 0;
            Net.sX = new Map;
            Net.WX = new Set;
            Net.Rjf = new Set;
            Net.RX = new List_1.default(SendMessageCache.NullMessageCache);
            Net.XX = new Map;
            Net.jX = new Map;
            Net.HX = new Map;
            Net.wX = Stats_1.Stat.Create("Net.Call");
            Net.NX = Stats_1.Stat.Create("Net.SendInternal");
            Net.aif = Stats_1.Stat.Create("Net.CsCallDecode");
            Net.MX = new Set;
            Net.aX = 0;
            Net.hX = 0;
            Net.lX = 0;
            Net.w5 = 0;
            Net.aha = 0;
            Net.nha = !1;
            Net.uX = !1;
            Net.cX = !1;
            Net.mX = !1;
            Net.dX = !1;
            Net.YK = void 0;
            Net.JK = void 0;
            Net.zK = void 0, Net.$K = void 0;
            Net.NetEventDispatcher = void 0;
            Net.rpa = void 0;
            Net.fIo = new List_1.default(new CallbackQueueItem(() =>
            {}, 103, !0));
            Net._ul = 0;
            Net.hul = !1;
            Net.fX = () => 0 === _a.fIo.Count || !(!_a.hul || 0 !== _a._ul);
            Net.pX = () =>
            {
                if (!Net.ipa())
                {
                    let e = _a.fIo.GetHeadNextNode();
                    for (; e;)
                    {
                        if (!_a.hul || !e.Element?.IsPaused()) return Net.rpa = e.Element, _a.fIo.RemoveNode(e), _a._ul -= e.Element?.IsPaused() ? 0 : 1, void Net.ipa();
                        e = e.Next
                    }
                }
            };
            Net.npa = Stats_1.Stat.Create("Net.AddRequestMask");
            Net.apa = Stats_1.Stat.Create("Net.RemoveRequestMask");
            Net.kX = Stats_1.Stat.Create("Net.Encode");
            Net.NyE = () =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 64, "Net channel connected", ["channel", Net.CurrentChannelName]), _a.Doa(0), Net.NetEventDispatcher?.KcpConnectSuccess()
            };
            Net.Doa = e =>
            {
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 31, "Net connect result:", ["channel", Net.CurrentChannelName], ["result", e]), void 0 !== Net.IX && TimerSystem_1.GameplayTimerSystem.Has(Net.IX) && (TimerSystem_1.GameplayTimerSystem.Remove(Net.IX); Net.IX = void 0), 1 !== e || !Net.rvu(!1))
                {
                    if (4 === e || 5 === e)
                    {
                        if (Net.rvu(!0)) return;
                        Net.WyE()
                    }
                    Net.Moa && (Net.Moa(e); Net.Moa = void 0), Net.VyE(0 === e ? 2 : 0)
                }
            };
            Net.nX = (e, t, N, a, o) =>
            {
                switch (Net.NetEventDispatcher?.OnError(e, t, N, a, o), e)
                {
                    case 1:
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 31, "SocketError", ["errorCode", t], ["Size", N], ["Read", a]), 0 !== t && Net.$K?.(t);
                        break;
                    case 3:
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 31, "DecryptError", ["Result", t], ["Type", N], ["RpcId", a], ["MessageId", o]);
                        break;
                    case 4:
                        _a.IGd(t)
                }
            };
            Net.iX = (e, t, N, a) =>
            {
                Net.JX(2, e, N, a, t)
            };
            Net.oX = (e, t, N, a) =>
            {
                Net.JX(3, e, N, a, t), Net.NetEventDispatcher?.ReceiveException(e, t, N, a)
            };
            Net.tvu = e =>
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("Net", 64, "Net TCP exception:", ["TcpHosts", (0, NetHostInfo_1.formatNetHostInfos)(NetInfo_1.NetInfo.TcpHosts)], ["ErrorCode", e]);
                4 === Net.aha ? Net.$K?.(e) : Net.Doa(4), Net.NetEventDispatcher?.ReceiveTcpException(e)
            };
            Net.rX = (e, t, N) =>
            {
                Net.JX(4, e, t, N), Net.NetEventDispatcher?.ReceivePush(e, t, N)
            };
            Net.ovu = () =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 64, "Net TCP connected, session uses TCP:", ["TcpHosts", (0, NetHostInfo_1.formatNetHostInfos)(NetInfo_1.NetInfo.TcpHosts)], ["UdpPort", Net.Ioa], ["LoginTraceId", NetInfo_1.NetInfo.LoginTraceId]);
                Net.HyE = !0, Net.Doa(0)
            };
            Net.nvu = () =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Net", 64, "Net TCP connect failed:", ["TcpHosts", (0, NetHostInfo_1.formatNetHostInfos)(NetInfo_1.NetInfo.TcpHosts)]), Net.Doa(4)
            };
            //# sourceMappingURL=Net.js.map
