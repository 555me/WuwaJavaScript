"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ChatTeamTipsContent = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class ChatTeamTipsContent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.yOd = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText]
        ]
    }
    Refresh(e) {
        switch (this.yOd = e, this.yOd.NoticeType) {
            case Protocol_1.Aki.Protocol.GFs.Proto_EnterTeam:
                var i = this.GetItem(1),
                    t = this.GetItem(3),
                    r = this.GetText(4),
                    s = this.yOd.SenderPlayerName;
                i.SetUIActive(!1), t.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalText(r, "PlayerEnterTeam", s);
                break;
            case Protocol_1.Aki.Protocol.GFs.Proto_ExitTeam:
                i = this.GetItem(1), t = this.GetItem(3), r = this.GetText(2), s = this.yOd.SenderPlayerName;
                i.SetUIActive(!0), t.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalText(r, "PlayerLeaveTeam", s)
        }
        this.sSt()
    }
    sSt() {
        var e = this.GetText(0),
            i = this.yOd.TimeStamp,
            t = this.yOd.LastTimeStamp,
            r = TimeUtil_1.TimeUtil.GetServerTime();
        i - t < ModelManager_1.ModelManager.ChatModel.ShowTimeDifferent && 0 !== t ? e.SetUIActive(!1) : (t =
            TimeUtil_1.TimeUtil.GetDataFromTimeStamp(i), i = TimeUtil_1.TimeUtil.GetDataFromTimeStamp(r), t
            .Day === i.Day ? (LguiUtil_1.LguiUtil.SetLocalText(e, "HourText", t.Hour, t.Minute), e
                .SetUIActive(!0)) : t.Day !== i.Day && t.Year === i.Year ? (LguiUtil_1.LguiUtil
                .SetLocalText(e, "DayText", t.Month, t.Day, t.Hour, t.Minute), e.SetUIActive(!0)) : t
            .Year !== i.Year ? (LguiUtil_1.LguiUtil.SetLocalText(e, "YearText", t.Year, t.Month, t.Day, t
                .Hour, t.Minute), e.SetUIActive(!0)) : e.SetUIActive(!1))
    }
}
exports.ChatTeamTipsContent = ChatTeamTipsContent;
//# sourceMappingURL=ChatTeamTipsContent.js.map
