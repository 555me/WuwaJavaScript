"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueExitPopView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityManager_1 = require("../../Activity/ActivityManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    WeeklyRogueController_1 = require("../WeeklyRogueController");
class WeeklyRogueExitPopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OYd = void 0, this.qYd = void 0, this.Vho = () => {
            UiManager_1.UiManager.CloseView(this.Info.Name, e => {
                ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks
                        .Proto_RogueWeekly)
                    ?.InstanceSettleRequest()
            })
        }, this.Hho = () => {
            WeeklyRogueController_1.WeeklyRogueController.Instance?.MarkAutoOpenDailyActivityWeekly(),
                UiManager_1.UiManager.CloseView(this.Info.Name, e => {
                    ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                        .LeaveInstanceDungeonRequest()
                })
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    OnStart() {
        this.OYd = new ButtonItem_1.ButtonItem(this.GetItem(1)), this.qYd = new ButtonItem_1.ButtonItem(this
                .GetItem(2)), this.OYd.SetFunction(this.Vho), this.qYd.SetFunction(this.Hho), this.OYd
            .SetLocalTextNew("WeeklyRogue_ExitTip_button1"), this.qYd.SetLocalTextNew(
                "WeeklyRogue_ExitTip_button2");
        var e = ModelManager_1.ModelManager.WeeklyRogueModel.CurrentLayer,
            t = ModelManager_1.ModelManager.WeeklyRogueModel.MaxLayer,
            i = ModelManager_1.ModelManager.WeeklyRogueModel.CurrentScore;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "WeeklyRogue_ExitTip_CurRoom", e, t), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(3), "WeeklyRogue_ExitTip_Desc", i)
    }
}
exports.WeeklyRogueExitPopView = WeeklyRogueExitPopView;
//# sourceMappingURL=WeeklyRogueExitPopView.js.map
