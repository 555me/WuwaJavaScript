"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpPageTitlePanel = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    HelpController_1 = require("../../../../Help/HelpController"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    HELP_ID = 516;
class TotalTopUpPageTitlePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.fFo = () => {
            HelpController_1.HelpController.OpenHelpById(HELP_ID)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.fFo]
        ]
    }
    RefreshTime(e) {
        var e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(e),
            i = this.GetText(1);
        LguiUtil_1.LguiUtil.SetLocalTextNew(i, "TotalTopUp_1001", e.CountDownText ?? "")
    }
}
exports.TotalTopUpPageTitlePanel = TotalTopUpPageTitlePanel;
//# sourceMappingURL=TotalTopUpPageTitlePanel.js.map
