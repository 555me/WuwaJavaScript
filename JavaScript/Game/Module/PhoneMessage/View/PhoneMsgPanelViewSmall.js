"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMsgPanelViewSmall = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    PhoneMsgTipViewA_1 = require("./PhoneMsgTipViewA"),
    PhoneSystemChatPanel_1 = require("./PhoneSystemChatPanel");
class PhoneMsgPanelViewSmall extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.dlf = void 0, this.alf = void 0, this.Jzf = void 0, this.Hea = void 0, this.Jvt = () => {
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
        this.alf = new PhoneSystemChatPanel_1.PhoneSystemChatPanel, this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Jzf = new PhoneMsgTipViewA_1.PhoneMsgTipViewA;
        var e = [this.alf.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.Jzf.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())];
        await Promise.all(e), this.dlf = this.OpenParam, this.dlf && (this.GetItem(3).SetUIActive(this.dlf.NeedShowTips), this.dlf.ShortMessage) ? this.dlf.NeedShowTips && this.Jzf.OnRefreshByData(this.dlf.ShortMessage) : this.CloseMe()
    }
    OnStart() {
        var e, i;
        this.dlf.ShortMessage ? (i = ModelManager_1.ModelManager.PhoneMsgModel, e = this.dlf.ShortMessage.Id, (i = i.CreateShortMessageDisplayDataByShortMsgId(e)) ? (this.alf.RefreshByData(i), (i = new LogReportDefine_1.OnOpenPhoneViewLogEvent).i_open_way = 6, i.i_reason = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i), this.alf.LogReport(e, 2), this.dlf.NeedShowTips ? this.tbi("Start_Pop_Small") : this.tbi("Start_Small")) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "PhoneMsgPanelViewSmall打开失败: 没有找到对应的ShortMessageDisplayData"), this.CloseMe())) : this.CloseMe()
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