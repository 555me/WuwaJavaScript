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
        super(...arguments), this.Fsf = void 0, this.xsf = void 0, this.B6f = void 0, this.Hea = void 0, this.Jvt = () => {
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
        this.xsf = new PhoneSystemChatPanel_1.PhoneSystemChatPanel, this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.B6f = new PhoneMsgTipViewA_1.PhoneMsgTipViewA;
        var e = [this.xsf.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.B6f.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())];
        await Promise.all(e), this.Fsf = this.OpenParam, this.Fsf && (this.GetItem(3).SetUIActive(this.Fsf.NeedShowTips), this.Fsf.ShortMessage) ? this.Fsf.NeedShowTips && this.B6f.OnRefreshByData(this.Fsf.ShortMessage) : this.CloseMe()
    }
    OnStart() {
        var e, i;
        this.Fsf.ShortMessage ? (i = ModelManager_1.ModelManager.PhoneMsgModel, e = this.Fsf.ShortMessage.Id, (i = i.CreateShortMessageDisplayDataByShortMsgId(e)) ? (this.xsf.RefreshByData(i), (i = new LogReportDefine_1.OnOpenPhoneViewLogEvent).i_open_way = 6, i.i_reason = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i), this.xsf.LogReport(e, 2), this.Fsf.NeedShowTips ? this.tbi("Start_Pop_Small") : this.tbi("Start_Small")) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 43, "PhoneMsgPanelViewSmall打开失败: 没有找到对应的ShortMessageDisplayData"), this.CloseMe())) : this.CloseMe()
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