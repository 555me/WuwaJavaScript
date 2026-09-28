"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneMsgController = void 0;
const Log_1 = require("../../../Core/Common/Log");
PhoneMessageAttachmentById_1 = require("../../../Core/Define/ConfigQuery/PhoneMessageAttachmentById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
InputManager_1 = require("../../Ui/Input/InputManager");
UiManager_1 = require("../../Ui/UiManager");
UiModel_1 = require("../../Ui/UiModel");
class PhoneMsgController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.OnAddEvents();
        this.OnRegisterNetEvent(), InputManager_1.InputManager.RegisterOpenViewFunc("PhoneMsgPanelViewBig", PhoneMsgController.OpenPhoneMsgPanelViewBigByShortKey), !0
    }
    static OnClear()
    {
        return this.OnRemoveEvents();
        this.OnUnRegisterNetEvent(), !0
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowFloatTips; this.flf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnNewPhoneMsgNeedShowTips; this.flf)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShowFloatTips; this.flf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnNewPhoneMsgNeedShowTips; this.flf)
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(19211, PhoneMsgController.Clf), Net_1.Net.Register(29198, PhoneMsgController.plf)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(19211), Net_1.Net.UnRegister(29198)
    }
    static QuickOpenPhoneMsgPanelViewBig(e, n)
    {
        var a = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e);
        a ? (a = {
            ShortMessage: a,
            NeedShowTips: !1,
            NeedForceReadAllMsg: !1,
            OpenWay: n,
            ViewType: 1
        }, UiManager_1.UiManager.OpenView("PhoneMsgPanelViewBig", a)) : Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "短信配置不存在，msgId: " + e)
    }
    static OpenPhoneMsgTipView()
    {
        var e = ModelManager_1.ModelManager.PhoneMsgModel.CurrentToBeNotifiedMsgArray;
        if (ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowInitDone)
        {
            for (const r of e)
            {
                var n = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(r);
                if (n) switch (n.TipType)
                {
                    case 1:
                        break;
                    case 2:
                        Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "短信弹窗提示类型B未已经弃用,请通知策划更改配置");
                        break;
                    case 3:
                        var a = {
                            ShortMessage: n,
                            NeedShowTips: !0,
                            NeedForceReadAllMsg: !1,
                            OpenWay: 6,
                            ViewType: 2
                        };
                        UiManager_1.UiManager.OpenView("PhoneMsgPanelViewSmall", a);
                        break;
                    case 4:
                        a = {
                            ShortMessage: n,
                            NeedShowTips: !1,
                            NeedForceReadAllMsg: !1,
                            OpenWay: 6,
                            ViewType: 2
                        };
                        UiManager_1.UiManager.OpenView("PhoneMsgPanelViewSmall", a);
                        break;
                    case 5:
                        var o = {
                            ShortMessage: n,
                            NeedShowTips: !0,
                            NeedForceReadAllMsg: !0,
                            OpenWay: 6,
                            ViewType: 2
                        };
                        UiManager_1.UiManager.OpenView("PhoneMsgPanelViewSmall", o)
                }
            }
            e.length = 0
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhoneSystem", 44, "[仅警告，无需处理] 聊天气泡&背景未初始化完成，不能弹出短信弹窗提示，已缓存等待初始化完成后会正常弹出")
    }
    static TopPanelCheckAndPlayPhoneSequence()
    {
        var e = UiManager_1.UiManager.GetViewByName("BattleView");
        e && (e = e.OpenParam) && (e = e.GetTopPanelPhoneMsgButton()) && 0 !== ModelManager_1.ModelManager.PhoneMsgModel.CurrentToBeNotifiedMsgInSmallHeadQueue.length && e.CheckAndPlayPhoneSequence()
    }
    static TopPanelCheckAndPopHead(e)
    {
        var n;
        a = UiManager_1.UiManager.GetViewByName("BattleView");
        a && (a = a.OpenParam) && a.GetTopPanelPhoneMsgButton() && (-1 !== (n = (a = ModelManager_1.ModelManager.PhoneMsgModel.CurrentToBeNotifiedMsgInSmallHeadQueue).indexOf(e)) && a.splice(n, 1); e === ModelManager_1.ModelManager.PhoneMsgModel.CurrentShowingMsgIdInSmallHead) && (ModelManager_1.ModelManager.PhoneMsgModel.CurrentShowingMsgIdInSmallHead = 0)
    }
    static RequestAllMsg()
    {
        var e = new Protocol_1.Aki.Protocol.Iaf;
        Net_1.Net.Call(15653, e; e =>
        {
            e && e.Faf && (ModelManager_1.ModelManager.PhoneMsgModel.InitChatShow(e.Vaf, e.jaf, e.lVy, e.uVy, e.Naf, e.Haf, e._Vy, e.cVy), ModelManager_1.ModelManager.PhoneMsgModel.AddMessages(e.Faf, void 0, !1, !0))
        })
    }
    static async SetOneMessageAsReadAsync(e)
    {
        var n = ModelManager_1.ModelManager.PhoneMsgModel.GetPhoneMsgShortMsgDataByShortMsgId(e);
        if (n)
        {
            if (n.IsRead) return !0;
            var a = new Protocol_1.Aki.Protocol.baf;
            a = (a.v9n = e, await Net_1.Net.CallAsync(15211, a));
            if (a)
            {
                if (a.G9n === Protocol_1.Aki.Protocol.Q4n.KRs) return n.IsRead = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgSetAsRead, e), !0;
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(a.G9n, 21455)
            }
        }
        return !1
    }
    static async ShortMessageReplyAsync(e, n, a)
    {
        var o = new Protocol_1.Aki.Protocol.waf;
        o = (o.v9n = e, o.$af = n; o.Waf = a, await Net_1.Net.CallAsync(17071, o));
        if (o)
        {
            if (o.G9n === Protocol_1.Aki.Protocol.Q4n.KRs) return ModelManager_1.ModelManager.PhoneMsgModel.SetShortMsgOptionData(e, n, a), !0;
            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.G9n, 20362)
        }
        return !1
    }
    static async ShortMessageReceiveAsync(e)
    {
        var n = ModelManager_1.ModelManager.PhoneMsgModel.GetPhoneMsgShortMsgDataByShortMsgId(e);
        if (n)
        {
            var a = new Protocol_1.Aki.Protocol.Paf;
            a = (a.v9n = e, await Net_1.Net.CallAsync(16353, a));
            if (a)
            {
                if (a.G9n === Protocol_1.Aki.Protocol.Q4n.KRs) return n.IsReceived = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgSetReceived, e), !0;
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(a.G9n, 20362)
            }
        }
        return !1
    }
    static async UpdateProgressOfOneMessageAsync(e, n, a)
    {
        var n = ModelManager_1.ModelManager.PhoneMsgModel.CoverReadIndexToServerProgress(n);
        o = ModelManager_1.ModelManager.PhoneMsgModel.GetPhoneMsgShortMsgDataByShortMsgId(e);
        if (o)
        {
            var r = new Protocol_1.Aki.Protocol.Uaf;
            r = (r.v9n = e; r.Oaf = n; r.CM_ = a, await Net_1.Net.CallAsync(17215, r));
            if (r)
            {
                if (r.G9n === Protocol_1.Aki.Protocol.Q4n.KRs) return o.LatestProgress = n, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgReadProgressUpdate, e, n, a), !0;
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(r.G9n, 17070)
            }
        }
        return !1
    }
    static SendChangeChatDialogAndBgRequest(n, a)
    {
        var e = new Protocol_1.Aki.Protocol.kaf;
        e.Vaf = n;
        e.jaf = a, Net_1.Net.Call(27422, e; e =>
        {
            e && (e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatDialogId = n; ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatBgId = a, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgChatShowChange)) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 29072))
        })
    }
    static SendChangeChatThemeRequest(n)
    {
        var e = new Protocol_1.Aki.Protocol.nVy;
        e.lVy = n, Net_1.Net.Call(27042, e; e =>
        {
            e && (e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId = n, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgChatShowChange)) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 19186))
        })
    }
    static SendChangeChatCharmRequest(n)
    {
        var e = new Protocol_1.Aki.Protocol.aVy;
        e.uVy = n, Net_1.Net.Call(29957, e; e =>
        {
            e && (e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatCharmId = n, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgChatShowChange)) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 18908))
        })
    }
    static OpenAttachmentImgView(e)
    {
        var o = PhoneMessageAttachmentById_1.configPhoneMessageAttachmentById.GetConfig(e);
        if (o && o.AttachmentPath)
        {
            var r;
            t = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
            let a = o.AttachmentPathMaleVariant;
            switch (o.Type)
            {
                case "Image":
                    ModelManager_1.ModelManager.InfoDisplayModel.SetCurrentShowAttachmentType("Image");
                    a = a && t ? o.AttachmentPathMaleVariant : o.AttachmentPath, ModelManager_1.ModelManager.InfoDisplayModel.SetCurrentOpenInformationTexture(a);
                    break;
                case "Spine":
                {
                    let e = "";
                    n = "";
                    a ? (a = t ? o.AttachmentPathMaleVariant : o.AttachmentPath; r = t ? "nan" : "nv", [e, n] = o.AttachmentPath.split(","), ModelManager_1.ModelManager.InfoDisplayModel.SetAnimName(r)) : ([e, n] = o.AttachmentPath.split(","), ModelManager_1.ModelManager.InfoDisplayModel.SetAnimName("idle")), ModelManager_1.ModelManager.InfoDisplayModel.SetCurrentShowSpineAtlasPath(e), ModelManager_1.ModelManager.InfoDisplayModel.SetCurrentShowSpineDataPath(n), ModelManager_1.ModelManager.InfoDisplayModel.SetCurrentShowAttachmentType("Spine");
                    break
                }
                case "Mp4":
                    return ModelManager_1.ModelManager.InfoDisplayModel.SetCurrentShowAttachmentType("Mp4"), void(Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, `尚未支持附件类型为 ${o.Type},的放大功能。 附件Id: ` + e));
                default:
                    return void(Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, `未知的附件类型 ${o.Type}, 附件Id: ` + e))
            }
            ControllerHolder_1.ControllerHolder.InfoDisplayController.OpenInfoDisplayAttachmentBigImgView()
        }
    }
}
exports.PhoneMsgController = PhoneMsgController, (_a = PhoneMsgController).IsPhoneMsgTipEnable = !0;
PhoneMsgController.OpenPhoneMsgPanelViewBigByShortKey = () =>
{
    ModelManager_1.ModelManager.FunctionModel.IsOpen(10130) && (UiManager_1.UiManager.IsViewOpen("PhoneMsgPanelViewBig") ? UiManager_1.UiManager.CloseView("PhoneMsgPanelViewBig") : _a.OpenAndJumpShowTipShortMessage(4, 1))
};
PhoneMsgController.OpenAndJumpShowTipShortMessage = (e, n) =>
{
    var a = ModelManager_1.ModelManager.PhoneMsgModel.CurrentShowingMsgIdInSmallHead;
    let o = {
        ShortMessage: void 0,
        NeedShowTips: !1,
        NeedForceReadAllMsg: !1,
        OpenWay: e,
        ViewType: n
    };
    0 !== a && (a = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(a); o = {
        ShortMessage: a,
        NeedShowTips: !1,
        NeedForceReadAllMsg: !1,
        OpenWay: e,
        ViewType: n
    }), UiManager_1.UiManager.OpenView("PhoneMsgPanelViewBig", o)
};
PhoneMsgController.Clf = e =>
{
    e && ModelManager_1.ModelManager.PhoneMsgModel.OnPhoneMsgUpdateNotify(e)
};
PhoneMsgController.flf = () =>
{
    UiModel_1.UiModel.IsInMainView && PhoneMsgController.IsPhoneMsgTipEnable && ModelManager_1.ModelManager.PhoneMsgModel.CheckIsInWhiteList() && (_a.TopPanelCheckAndPlayPhoneSequence(), _a.OpenPhoneMsgTipView())
};
PhoneMsgController.plf = e =>
{
    e && ModelManager_1.ModelManager.PhoneMsgModel.OnPhoneMsgDialogAndBgAddNotify(e)
};
PhoneMsgController.nye = () =>
{
    _a.RequestAllMsg()
};
//# sourceMappingURL=PhoneMsgController.js.map
