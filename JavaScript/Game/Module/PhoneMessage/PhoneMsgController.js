"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMsgController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    PhoneMessageAttachmentById_1 = require("../../../Core/Define/ConfigQuery/PhoneMessageAttachmentById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    InputManager_1 = require("../../Ui/Input/InputManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    UiModel_1 = require("../../Ui/UiModel");
class PhoneMsgController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.OnAddEvents(), this.OnRegisterNetEvent(), InputManager_1.InputManager.RegisterOpenViewFunc(
            "PhoneMsgPanelViewBig", PhoneMsgController.OpenPhoneMsgPanelViewBigByShortKey), !0
    }
    static OnClear() {
        return this.OnRemoveEvents(), this.OnUnRegisterNetEvent(), !0
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.ShowFloatTips, this.flf), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnNewPhoneMsgNeedShowTips, this.flf)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ShowFloatTips, this.flf), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnNewPhoneMsgNeedShowTips, this.flf)
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(28666, PhoneMsgController.Clf), Net_1.Net.Register(27424, PhoneMsgController.plf)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(28666), Net_1.Net.UnRegister(27424)
    }
    static QuickOpenPhoneMsgPanelViewBig(e, n) {
        var a = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(e);
        a ? (a = {
                ShortMessage: a,
                NeedShowTips: !1,
                NeedForceReadAllMsg: !1,
                OpenWay: n,
                ViewType: 1
            }, UiManager_1.UiManager.OpenView("PhoneMsgPanelViewBig", a)) : Log_1.Log.CheckError() && Log_1.Log
            .Error("PhoneSystem", 43, "短信配置不存在，msgId: " + e)
    }
    static OpenPhoneMsgTipView() {
        var e = ModelManager_1.ModelManager.PhoneMsgModel.CurrentToBeNotifiedMsgArray;
        if (ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowInitDone) {
            for (const o of e) {
                var n = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(o);
                if (n) switch (n.TipType) {
                    case 1:
                        break;
                    case 2:
                        Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43,
                            "短信弹窗提示类型B未已经弃用,请通知策划更改配置");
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
                        var r = {
                            ShortMessage: n,
                            NeedShowTips: !0,
                            NeedForceReadAllMsg: !0,
                            OpenWay: 6,
                            ViewType: 2
                        };
                        UiManager_1.UiManager.OpenView("PhoneMsgPanelViewSmall", r)
                }
            }
            e.length = 0
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "聊天气泡&背景未初始化完成，不能弹出短信弹窗提示")
    }
    static TopPanelCheckAndPlayPhoneSequence() {
        var e = UiManager_1.UiManager.GetViewByName("BattleView");
        e && (e = e.OpenParam) && (e = e.GetTopPanelPhoneMsgButton()) && 0 !== ModelManager_1.ModelManager
            .PhoneMsgModel.CurrentToBeNotifiedMsgInSmallHeadQueue.length && e.CheckAndPlayPhoneSequence()
    }
    static TopPanelCheckAndPopHead(e) {
        var n, a = UiManager_1.UiManager.GetViewByName("BattleView");
        a && (a = a.OpenParam) && a.GetTopPanelPhoneMsgButton() && (-1 !== (n = (a = ModelManager_1.ModelManager
                    .PhoneMsgModel.CurrentToBeNotifiedMsgInSmallHeadQueue)
                .indexOf(e)) && a.splice(n, 1), e === ModelManager_1.ModelManager.PhoneMsgModel
            .CurrentShowingMsgIdInSmallHead) && (ModelManager_1.ModelManager.PhoneMsgModel
            .CurrentShowingMsgIdInSmallHead = 0)
    }
    static RequestAllMsg() {
        var e = new Protocol_1.Aki.Protocol.Iaf;
        Net_1.Net.Call(27935, e, e => {
            e && (e.Faf && (ModelManager_1.ModelManager.PhoneMsgModel.InitChatShow(e.Vaf, e.jaf, e.Naf,
                    e.Haf), ModelManager_1.ModelManager.PhoneMsgModel.AddMessages(e.Faf, void 0,
                    !1)), e.cy0) && ModelManager_1.ModelManager.PhoneMsgModel
                .UpdateNewPartnerAndSpeakerSet(e.cy0)
        })
    }
    static async SetOneMessageAsReadAsync(e) {
        var n = ModelManager_1.ModelManager.PhoneMsgModel.GetPhoneMsgShortMsgDataByShortMsgId(e);
        if (n) {
            if (n.IsRead) return !0;
            var a = new Protocol_1.Aki.Protocol.baf,
                a = (a.v9n = e, await Net_1.Net.CallAsync(27264, a));
            if (a) {
                if (a.G9n === Protocol_1.Aki.Protocol.Q4n.KRs) return n.IsRead = !0, EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.OnPhoneMsgSetAsRead, e), !0;
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(a.G9n, 23939)
            }
        }
        return !1
    }
    static async ShortMessageReplyAsync(e, n, a) {
        var r = new Protocol_1.Aki.Protocol.waf,
            r = (r.v9n = e, r.$af = n, r.Waf = a, await Net_1.Net.CallAsync(16619, r));
        if (r) {
            if (r.G9n === Protocol_1.Aki.Protocol.Q4n.KRs) return ModelManager_1.ModelManager.PhoneMsgModel
                .SetShortMsgOptionData(e, n, a), !0;
            ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(r.G9n, 24560)
        }
        return !1
    }
    static async ShortMessageReceiveAsync(e) {
        var n = ModelManager_1.ModelManager.PhoneMsgModel.GetPhoneMsgShortMsgDataByShortMsgId(e);
        if (n) {
            var a = new Protocol_1.Aki.Protocol.waf,
                a = (a.v9n = e, await Net_1.Net.CallAsync(25055, a));
            if (a) {
                if (a.G9n === Protocol_1.Aki.Protocol.Q4n.KRs) return n.IsReceived = !0, EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgSetReceived, e), !0;
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(a.G9n, 24560)
            }
        }
        return !1
    }
    static async UpdateProgressOfOneMessageAsync(e, n, a) {
        var n = ModelManager_1.ModelManager.PhoneMsgModel.CoverReadIndexToServerProgress(n),
            r = ModelManager_1.ModelManager.PhoneMsgModel.GetPhoneMsgShortMsgDataByShortMsgId(e);
        if (r) {
            var o = new Protocol_1.Aki.Protocol.Uaf,
                o = (o.v9n = e, o.Oaf = n, o.CM_ = a, await Net_1.Net.CallAsync(24899, o));
            if (o) {
                if (o.G9n === Protocol_1.Aki.Protocol.Q4n.KRs) return r.LatestProgress = n, EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgReadProgressUpdate, e, n, a), !0;
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.G9n, 25745)
            }
        }
        return !1
    }
    static SendChangeChatDialogAndBgRequest(n, a) {
        var e = new Protocol_1.Aki.Protocol.kaf;
        e.Vaf = n, e.jaf = a, Net_1.Net.Call(26164, e, e => {
            e && (e.G9n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.PhoneMsgModel
                    .CurrentUsingChatDialogId = n, ModelManager_1.ModelManager.PhoneMsgModel
                    .CurrentUsingChatBgId = a, EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.OnPhoneMsgChatShowChange)) : ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 19104))
        })
    }
    static OpenAttachmentImgView(e) {
        var r = PhoneMessageAttachmentById_1.configPhoneMessageAttachmentById.GetConfig(e);
        if (r && r.AttachmentPath) {
            var o, t = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
            let a = r.AttachmentPathMaleVariant;
            switch (r.Type) {
                case "Image":
                    ModelManager_1.ModelManager.InfoDisplayModel.SetCurrentShowAttachmentType("Image"), a = a &&
                        t ? r.AttachmentPathMaleVariant : r.AttachmentPath, ModelManager_1.ModelManager
                        .InfoDisplayModel.SetCurrentOpenInformationTexture(a);
                    break;
                case "Spine": {
                    let e = "",
                        n = "";
                    a ? (a = t ? r.AttachmentPathMaleVariant : r.AttachmentPath, o = t ? "nan" : "nv", [e, n] =
                            r.AttachmentPath.split(","), ModelManager_1.ModelManager.InfoDisplayModel
                            .SetAnimName(o)) : ([e, n] = r.AttachmentPath.split(","), ModelManager_1
                            .ModelManager.InfoDisplayModel.SetAnimName("idle")), ModelManager_1.ModelManager
                        .InfoDisplayModel.SetCurrentShowSpineAtlasPath(e), ModelManager_1.ModelManager
                        .InfoDisplayModel.SetCurrentShowSpineDataPath(n), ModelManager_1.ModelManager
                        .InfoDisplayModel.SetCurrentShowAttachmentType("Spine");
                    break
                }
                case "Mp4":
                    return ModelManager_1.ModelManager.InfoDisplayModel.SetCurrentShowAttachmentType("Mp4"),
                        void(Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43,
                            `尚未支持附件类型为 ${r.Type},的放大功能。 附件Id: ` + e));
                default:
                    return void(Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43,
                        `未知的附件类型 ${r.Type}, 附件Id: ` + e))
            }
            ControllerHolder_1.ControllerHolder.InfoDisplayController.OpenInfoDisplayAttachmentBigImgView()
        }
    }
}
exports.PhoneMsgController = PhoneMsgController, (_a = PhoneMsgController)
    .IsPhoneMsgTipEnable = !0, PhoneMsgController.OpenPhoneMsgPanelViewBigByShortKey = () => {
        ModelManager_1.ModelManager.FunctionModel.IsOpen(10130) && (UiManager_1.UiManager.IsViewOpen(
                "PhoneMsgPanelViewBig") ? UiManager_1.UiManager.CloseView("PhoneMsgPanelViewBig") : _a
            .OpenAndJumpShowTipShortMessage(4, 1))
    }, PhoneMsgController.OpenAndJumpShowTipShortMessage = (e, n) => {
        var a = ModelManager_1.ModelManager.PhoneMsgModel.CurrentShowingMsgIdInSmallHead;
        let r = {
            ShortMessage: void 0,
            NeedShowTips: !1,
            NeedForceReadAllMsg: !1,
            OpenWay: e,
            ViewType: n
        };
        0 !== a && (a = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(a), r = {
            ShortMessage: a,
            NeedShowTips: !1,
            NeedForceReadAllMsg: !1,
            OpenWay: e,
            ViewType: n
        }), UiManager_1.UiManager.OpenView("PhoneMsgPanelViewBig", r)
    }, PhoneMsgController.Clf = e => {
        e && ModelManager_1.ModelManager.PhoneMsgModel.OnPhoneMsgUpdateNotify(e)
    }, PhoneMsgController.flf = () => {
        UiModel_1.UiModel.IsInMainView && PhoneMsgController.IsPhoneMsgTipEnable && ModelManager_1.ModelManager
            .PhoneMsgModel.CheckIsInWhiteList() && (_a.TopPanelCheckAndPlayPhoneSequence(), _a.OpenPhoneMsgTipView())
    }, PhoneMsgController.plf = e => {
        e && ModelManager_1.ModelManager.PhoneMsgModel.OnPhoneMsgDialogAndBgAddNotify(e)
    }, PhoneMsgController.nye = () => {
        _a.RequestAllMsg()
    };
//# sourceMappingURL=PhoneMsgController.js.map
