"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueResultCheckView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityManager_1 = require("../../Activity/ActivityManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class WeeklyRogueResultCheckView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.BYd = 0, this.kYd = 0, this.OYd = void 0, this.qYd = void 0, this.Vho =
    () => {
            this.CloseMe()
        }, this.Hho = () => {
            UiManager_1.UiManager.CloseView(this.Info.Name, t => {
                ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks
                        .Proto_RogueWeekly)
                    ?.InstanceSettleRequest()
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
    OnBeforeCreate() {
        var t = this.OpenParam;
        this.BYd = t?.CurrentInGameScore ?? 0, this.kYd = t?.MaxInGameScore ?? 0
    }
    OnStart() {
        this.OYd = new ButtonItem_1.ButtonItem(this.GetItem(1)), this.qYd = new ButtonItem_1.ButtonItem(this
                .GetItem(2)), this.OYd.SetFunction(this.Vho), this.qYd.SetFunction(this.Hho), this.OYd
            .SetLocalTextNew("WeRougeEndButtonBack"), this.qYd.SetLocalTextNew("WeRougeEndButtonQuit"),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "WeRouge_ExitCopyPopup", this.BYd, this.kYd),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "PrefabtextItem_Roguetuichu02_Text")
    }
}
exports.WeeklyRogueResultCheckView = WeeklyRogueResultCheckView;
//# sourceMappingURL=WeeklyRogueResultCheckView.js.map
