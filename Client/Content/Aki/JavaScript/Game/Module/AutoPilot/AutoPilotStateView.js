"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotStateView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../Util/LguiUtil");
class AutoPilotStateView extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        this.Owt()
    }
    Owt() {
        var e = ModelManager_1.ModelManager.AutoPilotModel?.GetAutoPilotState();
        this.GetItem(0)?.SetUIActive(1 === e), this.GetItem(1)?.SetUIActive(2 === e), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), 1 === e ? "AutoPilot_PilotMode" : "AutoPilot_LoopPilotMode")
    }
}
exports.AutoPilotStateView = AutoPilotStateView;
//# sourceMappingURL=AutoPilotStateView.js.map