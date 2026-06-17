"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ChatController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    PlatformSdkManagerNew_1 = require("../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    EventCSharpBridge_1 = require("../../Common/Event/EventCSharpBridge"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    ChatDefine_1 = require("./ChatDefine"),
    PrivateChatRoom_1 = require("./PrivateChatRoom");
class ChatController extends UiControllerBase_1.UiControllerBase {
    static OnClear() {
        return this.M5a && TimerSystem_1.GameplayTimerSystem.Has(this.M5a) && (TimerSystem_1.GameplayTimerSystem
            .Remove(this.M5a), this.M5a = void 0), !0
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSelectChatFriend, this.LEt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnEnterTeam, this.Cze), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnLeaveTeam, this.vze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnEnterOnlineWorld, this.pze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnLeaveOnlineWorld, this.Mze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnRemoveFriend, this.DEt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .ResetModuleByResetToBattleView, this.REt), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnGetFriendInitData, this.UEt), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnWorldTeamPlayerInfoChanged, this.AEt), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsRequestAddMutePlayer, this.Lbf), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsRequestRemoveMutePlayer, this.Pbf), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.CsRequestChatOption, this.Abf)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSelectChatFriend, this.LEt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnEnterTeam, this.Cze), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnLeaveTeam, this.vze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnEnterOnlineWorld, this.pze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnLeaveOnlineWorld, this.Mze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnRemoveFriend, this.DEt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .ResetModuleByResetToBattleView, this.REt), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnGetFriendInitData, this.UEt), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnWorldTeamPlayerInfoChanged, this.AEt), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.CsRequestAddMutePlayer, this.Lbf), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.CsRequestRemoveMutePlayer, this.Pbf), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.CsRequestChatOption, this.Abf)
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(15585, this.PEt), Net_1.Net.Register(24562, this.xEt), Net_1.Net.Register(19817, this
                .wEt), Net_1.Net.Register(21473, this.BEt), Net_1.Net.Register(23455, this.bEt), Net_1.Net
            .Register(22002, this.qEt), Net_1.Net.Register(19277, this.Dhl)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(15585), Net_1.Net.UnRegister(24562), Net_1.Net.UnRegister(19817), Net_1.Net
            .UnRegister(21473), Net_1.Net.UnRegister(23455), Net_1.Net.UnRegister(22002), Net_1.Net.UnRegister(
                19277)
    }
    static PrivateChatRequest(l, t, o) {
        const r = [];
        ModelManager_1.ModelManager.KuroSdkModel.GetPlayerChatPermission(o) || r.push(o), ControllerHolder_1
            .ControllerHolder.KuroSdkController.GetCommunicationRestricted(ModelManager_1.ModelManager
                .PlayerInfoModel.GetThirdPartyAccountId(), e => {
                    1 === e ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(MultiTextLang_1
                                .configMultiTextLang.GetLocalTextNew("CommunicationRectricted")), this.O3a(),
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Chat", 27, "PrivateChatRequest 通信受限")) :
                        (o || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Chat", 5,
                                "PrivateChatRequest 私聊对象玩家Id不存在", ["targetPlayerId", o]), (e = new Protocol_1
                                .Aki.Protocol.$zn)
                            .p8n = l, e.P8n = t, e.B8n = o, e.D10 = r, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                "Chat", 5, "PrivateChatRequest 客户端请求私聊聊天", ["request", e]), Net_1.Net.Call(
                                29037, Protocol_1.Aki.Protocol.$zn.create(e), e => {
                                    var t = ModelManager_1.ModelManager.ChatModel,
                                        o = e.B8n,
                                        r = e.Q4n;
                                    if (r !== Protocol_1.Aki.Protocol.Q4n.KRs) return r === Protocol_1.Aki
                                        .Protocol.Q4n.Proto_ErrBanChatDefault ? void this.MAp(e.xSs) :
                                        void ControllerHolder_1.ControllerHolder.ErrorCodeController
                                        .OpenErrorCodeTipView(r, 25842);
                                    var r = e.O8n,
                                        a = e.ALs,
                                        n = ModelManager_1.ModelManager.PlayerInfoModel.GetId(),
                                        i = TimeUtil_1.TimeUtil.GetServerTime(),
                                        o = t.GetPrivateChatRoom(o),
                                        _ = o.GetLastTimeStamp(),
                                        e = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5,
                                                "PrivateChatResponse 私聊聊天服务端回应", ["response", e]), t
                                            .AddChatContent(o, r, n, a, l, Protocol_1.Aki.Protocol.GFs
                                                .Proto_None, !1, i, _), ModelManager_1.ModelManager.FriendModel
                                            ?.GetFriendById(n));
                                    e && t.RefreshChatPlayerData(n, e.PlayerHeadPhoto, e.PlayerName, e
                                            .PlayerTitleId, e.PlayerTitleStarLevel), ChatController
                                        .PrivateChatOperateRequest(Protocol_1.Aki.Protocol.xFs.Proto_ReadMsg,
                                        0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                            .OnRefreshChatRowData, !1)
                                }))
                })
    }
    static async O3a() {
        await ControllerHolder_1.ControllerHolder.KuroSdkController.OpenMessageBox(ModelManager_1.ModelManager
            .PlayerInfoModel.GetThirdPartyUserId(), 3, 6, 2)
    }
    static ChannelChatRequest(t, o, r) {
        var e = [];
        if (r === Protocol_1.Aki.Protocol.BFs.Proto_MatchTeam) {
            var a = ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamInfo();
            if (a)
                for (const i of a.TRs) e.push(i.W5n)
        } else if (r === Protocol_1.Aki.Protocol.BFs.Proto_WorldTeam) {
            a = ModelManager_1.ModelManager.OnlineModel.GetTeamList();
            if (a)
                for (const _ of a) e.push(_.PlayerId)
        }
        const n = [];
        for (const l of e) ModelManager_1.ModelManager.KuroSdkModel.GetPlayerChatPermission(l) || n.push(l);
        ControllerHolder_1.ControllerHolder.KuroSdkController.GetCommunicationRestricted(ModelManager_1
            .ModelManager.PlayerInfoModel.GetThirdPartyAccountId(), e => {
                1 === e ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(MultiTextLang_1
                            .configMultiTextLang.GetLocalTextNew("CommunicationRectricted")), this.O3a(),
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Chat", 27, "PrivateChatRequest 通信受限")) :
                    ((e = new Protocol_1.Aki.Protocol.iZn)
                        .w8n = Protocol_1.Aki.Protocol.bFs.Proto_Team, e.b8n = r, e.p8n = t, e.P8n = o, e
                        .D10 = n, Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5,
                            "ChannelChatRequest 客户端请求队伍聊天", ["request", e]), Net_1.Net.Call(19255,
                            Protocol_1.Aki.Protocol.iZn.create(e), e => {
                                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) return e.Q4n === Protocol_1
                                    .Aki.Protocol.Q4n.Proto_ErrBanChatDefault ? void this.MAp(e.xSs) :
                                    void ControllerHolder_1.ControllerHolder.ErrorCodeController
                                    .OpenErrorCodeTipView(e.Q4n, 28142);
                                Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5,
                                    "ChannelChatRequest 队伍聊天服务端回应", ["response", e])
                            }))
            })
    }
    static async hSl(e) {
        var e = e.PLs,
            t = e.N8n,
            o = await ControllerHolder_1.ControllerHolder.KuroSdkController.GetSdkBlockingUser();
        if (o) {
            var r = "" !== e.KI_ ? e.KI_ : e.aTC;
            if (o.get(r)) return
        }
        var o = ModelManager_1.ModelManager.ChatModel,
            r = o.TryGetPrivateChatRoom(t),
            a = e.O8n,
            n = Number(MathUtils_1.MathUtils.LongToBigInt(e.k8n)),
            n = Number(n),
            i = e.P8n,
            _ = e.p8n,
            l = ModelManager_1.ModelManager.FriendModel?.GetFriendById(t);
        l && o.RefreshChatPlayerData(t, l.PlayerHeadPhoto, l.PlayerName, l.PlayerTitleId, l
                .PlayerTitleStarLevel), r.GetIsOpen() ? (l = e.F8n, e = r.GetLastTimeStamp(), o.AddChatContent(
                r, a, t, i, _, Protocol_1.Aki.Protocol.GFs.Proto_None, l, n, e)) : (o
                .RequestOpenPrivateChatRoom(r), o.AddChatRowData(t, i, _, !1, 1, n, t)), ChatController
            .PrivateChatOperateRequest(Protocol_1.Aki.Protocol.xFs.Proto_ReadMsg, 0), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.OnRefreshChatRowData, !1)
    }
    static async RJa(e) {
        var t, o, r, a, n, i, _, l, s, C, h, v = ModelManager_1.ModelManager.ChatModel;
        let g = void 0,
            M = void 0;
        M = e.b8n === Protocol_1.Aki.Protocol.BFs.Proto_MatchTeam ? (g = v.GetTeamChatRoom(), "TeamMatch") : (
            g = v.GetWorldChatRoom(), "TeamWorld"), g && (e.qLs?.NLs === Protocol_1.Aki.Protocol.GFs
            .Proto_ClearMessages ? (g.Reset(), v.DeleteTeamChat(), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnRefreshChatRowData, !1), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnOpenChatRoom, g)) : 5 !== (await PlatformSdkManagerNew_1
                .PlatformSdkManagerNew.GetPlatformSdk()
                ?.GetTargetRelation([e.qLs.KI_]))
            .get(e.qLs.KI_) && (t = TimeUtil_1.TimeUtil.GetServerTime(), o = (e = e.qLs)
                .GLs, r = e.P8n, a = e.p8n, n = e.NLs, i = g.GetLastTimeStamp(), _ = e.kLs, l = e.OLs, s = e
                .w8d, C = e.L8d, h = "" !== e.YI_ ? e.YI_ : e.hTC, e = "" !== e.KI_ ? e.KI_ : e.aTC, v
                .AddChatContent(g, M, o, r, a, n, !0, t, i, _, l, h, e), v.RefreshChatPlayerData(o, l, _, s,
                    C), n !== Protocol_1.Aki.Protocol.GFs.Proto_EnterTeam) && n !== Protocol_1.Aki.Protocol
            .GFs.Proto_ExitTeam && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnRefreshChatRowData, !1))
    }
    static PrivateChatHistoryRequest(r) {
        ControllerHolder_1.ControllerHolder.KuroSdkController.GetCommunicationRestricted(ModelManager_1
            .ModelManager.PlayerInfoModel.GetThirdPartyAccountId(), e => {
                1 === e ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Chat", 27,
                    "PrivateChatHistoryRequest 通信受限") : ((e = new Protocol_1.Aki.Protocol.Wzn)
                    .B8n = r, this.IsInRequestHistory = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "Chat", 5, "PrivateChatHistoryRequest 客户端请求最近的私聊记录", ["request", e]), Net_1.Net
                    .Call(20405, Protocol_1.Aki.Protocol.Wzn.create(e), e => {
                        var t, o;
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5,
                                "PrivateChatHistoryResponse 私聊聊天历史服务端回应", ["response", e]), e
                            .Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (ChatController
                                .IsInRequestHistory = !1, t = ModelManager_1.ModelManager.ChatModel,
                                o = (e = e.R5n)
                                .B8n) && (t = t.GetPrivateChatRoom(o)) && (o = e.ULs) && !(o
                                .length <= 0) && this.$za(t, e.ULs, r)
                    }))
            })
    }
    static async $za(e, t, o) {
        var r, a = await ControllerHolder_1.ControllerHolder.KuroSdkController.GetSdkBlockingUser(),
            n = [];
        for (const i of t) a && (r = "" !== i.KI_ ? i.KI_ : i.aTC, a.get(r)) || n.push(i);
        ModelManager_1.ModelManager.ChatModel.AddPrivateHistoryChatContent(e, n), ChatController
            .PrivateChatOperateRequest(Protocol_1.Aki.Protocol.xFs.Proto_OpenChat, o)
    }
    static async Xza(e) {
        var t = await ControllerHolder_1.ControllerHolder.KuroSdkController.GetSdkBlockingUser(),
            o = ModelManager_1.ModelManager.ChatModel,
            r = (o.RemoveChatRowDataByChatRoomType(1), []);
        for (const v of e.bLs) {
            var a, n = v.B8n,
                r = [];
            let e = !1;
            for (const g of v.ULs) t && (a = "" !== g.KI_ ? g.KI_ : g.aTC, t.get(a)) ? e = !0 : r.push(g);
            if (!(e || r.length <= 0)) {
                var i = o.TryGetPrivateChatRoom(n);
                i.Reset(), o.AddPrivateHistoryChatContent(i, r);
                for (const M of r) {
                    var _ = M.N8n,
                        l = M.P8n,
                        s = M.p8n,
                        C = M.F8n,
                        h = Number(MathUtils_1.MathUtils.LongToBigInt(M.k8n));
                    C && i && o.SetChatRoomRedDot(i, !0), o.AddChatRowData(_, l, s, C, 1, h, n, void 0, void 0,
                        !1)
                }
            }
        }
        o.SortChatRowData(), o.ClampChatRowDataListLength();
        for (const f of o.GetChatRowDataList()) Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5,
            "[ChatDebug]PrivateChatHistoryNotify---打印最终聊天数据", ["Content", f.Content], ["TimeStamp", f
                .TimeStamp
            ], ["IsOfflineMassage", f.IsOfflineMassage]);
        ChatController.PrivateChatOperateRequest(Protocol_1.Aki.Protocol.xFs.Proto_ReadMsg, 0), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnRefreshChatRowData, !0)
    }
    static async Nrh(e) {
        var t = new Array;
        for (const f of e.VLs) "" === f.KI_ || t.includes(f.KI_) || t.push(f.KI_);
        let o = new Map;
        0 < t.length && (o = await PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()
            ?.GetTargetRelation(t));
        var r = ModelManager_1.ModelManager.ChatModel;
        let a = void 0,
            n = void 0;
        if (r.RemoveChatRowDataByChatRoomType(2, 3), a = e.b8n === Protocol_1.Aki.Protocol.BFs.Proto_MatchTeam ?
            (n = 2, r.GetTeamChatRoom()) : (n = 3, r.GetWorldChatRoom())) {
            var i, _, l, s, C, h, v, g, M, e = e.VLs;
            r.AddTeamHistoryChatContent(a, e);
            for (const c of e) 5 === o.get(c.KI_) || (i = c.GLs, _ = c.P8n, l = c.p8n, s = c.NLs, C = c.kLs, h =
                c.OLs, v = c.w8d, g = c.L8d, M = Number(MathUtils_1.MathUtils.LongToBigInt(c.FLs)), r
                .RefreshChatPlayerData(i, h, C, v, g), s === Protocol_1.Aki.Protocol.GFs.Proto_None && r
                .AddChatRowData(i, _, l, !0, n, M, 0, C, h));
            r.SortChatRowData(), r.ClampChatRowDataListLength();
            for (const d of r.GetChatRowDataList()) Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5,
                "[ChatDebug]ChannelChatHistoryNotify---打印最终聊天数据", ["Content", d.Content], ["TimeStamp", d
                    .TimeStamp
                ], ["IsOfflineMassage", d.IsOfflineMassage]);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshChatRowData, !0)
        }
    }
    static ChatMutePlayerRequest(e, t) {
        var o = new Protocol_1.Aki.Protocol.Jzn;
        o.B8n = e, o.q8n = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5,
            "ChatMutePlayerRequest 客户端请求屏蔽", ["request", o]), Net_1.Net.Call(20527, Protocol_1.Aki.Protocol
            .Jzn.create(o), this.NEt), t ? (ModelManager_1.ModelManager.ChatModel.AddMutePlayer(e),
            EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsSyncAddMutePlayer, e)) : (
            ModelManager_1.ModelManager.ChatModel.RemoveMutePlayer(e), EventCSharpBridge_1.EventCSharpBridge
            .Emit(EventDefine_1.EEventName.TsSyncRemoveMutePlayer, e))
    }
    static ChatReportPush(e) {}
    static PrivateChatOperateRequest(e, t) {
        var o = new Protocol_1.Aki.Protocol.Zzn;
        o.Q5n = e, o.G8n = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5,
                "PrivateChatOperateRequest 客户端请求聊天操作", ["request", o]), Net_1.Net.Call(17589, Protocol_1.Aki
                .Protocol.Zzn.create(o), this.OEt), e === Protocol_1.Aki.Protocol.xFs.Proto_CloseChat &&
            ModelManager_1.ModelManager.ChatModel.ClosePrivateChatRoom(t)
    }
    static OpenFriendChat(e) {
        ModelManager_1.ModelManager.ChatModel.SelectedPrivateChatFriend(e), UiManager_1.UiManager.OpenView(
            "ChatView")
    }
    static TryActiveDeleteFriendTips(e) {
        var t;
        UiManager_1.UiManager.IsViewShow("ChatView") && (t = ModelManager_1.ModelManager.ChatModel
                .GetJoinedChatRoom()) && t instanceof PrivateChatRoom_1.PrivateChatRoom && t
        .GetTargetPlayerId() === e && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                "DeleteFriendText")
    }
    static S5a() {
        var e = new Protocol_1.Aki.Protocol.Xzn;
        Net_1.Net.Call(17219, e, e => {
            e.XI_ || this.M5a && TimerSystem_1.GameplayTimerSystem.Has(this.M5a) || (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("Chat", 5,
                    "PrivateChatDataResponse 服务端加载聊天数据失败，等待一段时间后重新请求", ["DelayTime", ChatDefine_1
                        .DELAY_PRIVATE_CHAT_DATA_REQUEST_TIME
                    ]), this.M5a = TimerSystem_1.GameplayTimerSystem.Delay(this.E5a, ChatDefine_1
                    .DELAY_PRIVATE_CHAT_DATA_REQUEST_TIME))
        })
    }
    static RequestChatOption(t) {
        ControllerHolder_1.ControllerHolder.FriendController.RequestPlayerCurrentDeactivationState(t, e => {
            e ? (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("PlayerDeleteSelf"),
                ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(9,
                    void 0, void 0, [e])) : UiManager_1.UiManager.OpenView("ChatOption", t)
        })
    }
}
exports.ChatController = ChatController, (_a = ChatController)
    .IsInRequestHistory = !1, ChatController.M5a = void 0, ChatController.REt = () => {
        UiManager_1.UiManager.IsViewShow("ChatView") && UiManager_1.UiManager.CloseView("ChatView")
    }, ChatController.LEt = e => {
        ModelManager_1.ModelManager.ChatModel.SelectedPrivateChatFriend(e)
    }, ChatController.FQe = e => {
        "ChatView" === e && (ModelManager_1.ModelManager.ChatModel.IsOpenedChatView = !0)
    }, ChatController.pze = () => {
        ModelManager_1.ModelManager.ChatModel.GetWorldChatRoom() || ModelManager_1.ModelManager.ChatModel
            .SetWorldChatRoom(ModelManager_1.ModelManager.ChatModel.NewWorldChatRoom()), EventCSharpBridge_1
            .EventCSharpBridge.Emit(EventDefine_1.EEventName.TsSyncChatEnterOnlineWorld)
    }, ChatController.Mze = () => {
        var e = ModelManager_1.ModelManager.ChatModel,
            t = (e.SetWorldChatRoom(void 0), e.SetTeamChatRowDataVisible(!1), e.GetWorldChatRoom());
        t && e.SetChatRoomRedDot(t, !1), UiManager_1.UiManager.IsViewShow("ChatView") && UiManager_1.UiManager
            .CloseView("ChatView"), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                .TsSyncChatLeaveOnlineWorld)
    }, ChatController.Cze = () => {
        var e = ModelManager_1.ModelManager.ChatModel;
        e.SetTeamChatRoom(e.NewTeamChatRoom()), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
            .TsSyncChatEnterTeam)
    }, ChatController.vze = () => {
        var e = ModelManager_1.ModelManager.ChatModel,
            t = (e.SetTeamChatRoom(void 0), e.SetTeamChatRowDataVisible(!1), e.GetTeamChatRoom());
        t && e.SetChatRoomRedDot(t, !1), UiManager_1.UiManager.IsViewShow("ChatView") && UiManager_1.UiManager
            .CloseView("ChatView"), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName
                .TsSyncChatLeaveTeam)
    }, ChatController.DEt = e => {
        ModelManager_1.ModelManager.ChatModel.RemovePrivateChatRoom(e)
    }, ChatController.PEt = t => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5, "PrivateMessageNotify 私聊聊天服务端通知", ["notify", t]),
            ControllerHolder_1.ControllerHolder.KuroSdkController.GetCommunicationRestricted(ModelManager_1.ModelManager
                .PlayerInfoModel.GetThirdPartyAccountId(), e => {
                    1 === e ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Chat", 27, "PrivateChatRequest 通信受限") : _a.hSl(
                        t)
                })
    }, ChatController.xEt = t => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5, "ChannelChatMessageNotify 队伍聊天服务端通知", ["notify", t]),
            ControllerHolder_1.ControllerHolder.KuroSdkController.GetCommunicationRestricted(ModelManager_1.ModelManager
                .PlayerInfoModel.GetThirdPartyAccountId(), e => {
                    1 === e ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Chat", 27, "PrivateChatRequest 通信受限") : _a.RJa(
                        t)
                })
    }, ChatController.wEt = t => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5, "PrivateChatHistoryNotify 服务端推送最近的私人聊天历史记录"),
            ControllerHolder_1.ControllerHolder.KuroSdkController.GetCommunicationRestricted(ModelManager_1.ModelManager
                .PlayerInfoModel.GetThirdPartyAccountId(), e => {
                    1 === e ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Chat", 27, "PrivateChatHistoryRequest 通信受限") :
                        _a.Xza(t)
                })
    }, ChatController.BEt = t => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5, "ChannelChatHistoryNotify 服务端推送最近的队伍聊天历史记录"),
            ControllerHolder_1.ControllerHolder.KuroSdkController.GetCommunicationRestricted(ModelManager_1.ModelManager
                .PlayerInfoModel.GetThirdPartyAccountId(), e => {
                    1 === e ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Chat", 27, "PrivateChatHistoryRequest 通信受限") :
                        _a.Nrh(t)
                })
    }, ChatController.bEt = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5, "ChatMutePlayerListNotify 服务端通知屏蔽列表", ["notify", e]);
        var t = ModelManager_1.ModelManager.ChatModel;
        t.ClearAllMutePlayer();
        for (const o of e.W5n) t.AddMutePlayer(o)
    }, ChatController.NEt = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5, "ChatMutePlayerResponse 服务端屏蔽回应", ["response", e]);
        e = e.BLs;
        if (e && 0 !== e.length) {
            var t = ModelManager_1.ModelManager.ChatModel;
            for (const o of e) t.RemoveMutePlayer(o)
        }
    }, ChatController.qEt = e => {
        _a.MAp(e.xSs)
    }, ChatController.MAp = e => {
        var e = MathUtils_1.MathUtils.LongToBigInt(e),
            e = Number(e) - TimeUtil_1.TimeUtil.GetServerTime(),
            e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat8(e),
            t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_BanChatTextTime_Text"),
            t = StringUtils_1.StringUtils.Format(t, e);
        ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(t)
    }, ChatController.Dhl = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5, "PrivateMessageNotify 私聊聊天服务端通知删除信息", ["notify", e]);
        for (const t of e.W5n) ModelManager_1.ModelManager.ChatModel.DeletePrivateChat(t), ModelManager_1.ModelManager
            .ChatModel.GetPrivateChatRoom(t)
            ?.Close(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnClosePrivateChatRoom, t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshChatRowData, !1)
    }, ChatController.OEt = e => {
        e.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrBanChatDefault && Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat",
            5, "PrivateChatOperateResponse 聊天操作回应", ["response", e])
    }, ChatController.UEt = () => {
        _a.S5a()
    }, ChatController.E5a = () => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Chat", 5, "PrivateChatDataResponse 开始重新请求"), _a.S5a(), _a.M5a = void 0
    }, ChatController.AEt = e => {
        var t = e.W5n,
            o = ModelManager_1.ModelManager.ChatModel.GetChatPlayerData(t);
        if (o) {
            switch (e.JDs) {
                case Protocol_1.Aki.Protocol.i7s.Proto_Head:
                    o.SetPlayerIcon(e.V8n);
                    break;
                case Protocol_1.Aki.Protocol.i7s.H8n:
                    o.SetPlayerName(e.j8n);
                    break;
                case Protocol_1.Aki.Protocol.i7s.Proto_PlayerTitle:
                    o.SetPlayerTitle(e.j8n);
                    break;
                case Protocol_1.Aki.Protocol.i7s.v7n:
                    o.SetSex(e.V8n)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnChatPlayerInfoChanged, t)
        }
    }, ChatController.Lbf = e => {
        ModelManager_1.ModelManager.ChatModel.AddMutePlayer(e)
    }, ChatController.Pbf = e => {
        ModelManager_1.ModelManager.ChatModel.RemoveMutePlayer(e)
    }, ChatController.Abf = e => {
        ChatController.RequestChatOption(e)
    };
//# sourceMappingURL=ChatController.js.map
