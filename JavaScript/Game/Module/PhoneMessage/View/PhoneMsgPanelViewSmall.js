"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMsgPanelViewSmall = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    GameSettingsDeviceRender_1 = require("../../../GameSettings/GameSettingsDeviceRender"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    PhoneMsgTipViewA_1 = require("./PhoneMsgTipViewA"),
    PhoneSystemChatPanel_1 = require("./PhoneSystemChatPanel");
class PhoneMsgPanelViewSmall extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.wlf = void 0, this.Mlf = void 0, this.Zzf = void 0, this.Hea = void 0, this
            .Jvt = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.Jvt]
        ]
    }
    async OnBeforeStartAsync() {
        var e;
        ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowInitDone ? (this.Mlf = new PhoneSystemChatPanel_1
            .PhoneSystemChatPanel, this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem),
            this.Zzf = new PhoneMsgTipViewA_1.PhoneMsgTipViewA, e = [this.Mlf.CreateThenShowByActorAsync(
                this.GetItem(2)
                .GetOwner()), this.Zzf.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())], await Promise.all(e), this.wlf = this.OpenParam, this.wlf && (this.GetItem(3)
                .SetUIActive(this.wlf.NeedShowTips), this.wlf.ShortMessage) ? (this.wlf.NeedShowTips && this
                .Zzf.OnRefreshByData(this.wlf.ShortMessage), this.GetButton(1)
                ?.RootUIComp.SetUIActive(!1), this.wlf.NeedForceReadAllMsg ? this.Mlf && (this.Mlf
                    .OnMsgReadFinished = () => {
                        this.GetButton(1)
                            ?.RootUIComp.SetUIActive(!0)
                    }) : this.GetButton(1)
                ?.RootUIComp.SetUIActive(!0)) : this.CloseMe()) : (Log_1.Log.CheckError() && Log_1.Log
            .Error("PhoneSystem", 43, "聊天气泡&背景未初始化完成，不能打开手机通讯大界面。"), this.CloseMe())
    }
    OnStart() {
        var e, i;
        this.wlf.ShortMessage ? (i = ModelManager_1.ModelManager.PhoneMsgModel, e = this.wlf.ShortMessage.Id, (
            i = i.CreateShortMessageDisplayDataByShortMsgId(e)) ? (this.Mlf.RefreshByData(i), (i =
                new LogReportDefine_1.OnOpenPhoneViewLogEvent)
            .i_open_way = 6, i.i_reason = 2, ControllerHolder_1.ControllerHolder.LogReportController
            .LogReport(i), this.Mlf.LogReport(e, 2), this.wlf.NeedShowTips ? this.tbi(
            "Start_Pop_Small") : this.tbi("Start_Small")) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                "PhoneSystem", 43, "PhoneMsgPanelViewSmall打开失败: 没有找到对应的ShortMessageDisplayData"), this
            .CloseMe())) : this.CloseMe()
    }
    OnBeforeShow() {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.TemporaryDisableFrameGeneration(
            "PhoneMsgPanelViewSmall")
    }
    OnAfterHide() {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelTemporaryDisableFrameGeneration(
            "PhoneMsgPanelViewSmall")
    }
    tbi(e) {
        this.Hea?.StopSequenceByKey(e), this.Hea?.PlayLevelSequenceByName(e)
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0
    }
}
exports.PhoneMsgPanelViewSmall = PhoneMsgPanelViewSmall;
//# sourceMappingURL=PhoneMsgPanelViewSmall.js.map
