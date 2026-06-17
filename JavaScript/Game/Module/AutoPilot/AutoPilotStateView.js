"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotStateView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../Ui/Base/UiSequencePlayer"),
    LguiUtil_1 = require("../Util/LguiUtil");
class AutoPilotStateView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.GetRootItem()), this.Owt()
    }
    OnBeforeShow() {
        this.$pt?.PlaySequence("Start")
    }
    Owt() {
        var e = ModelManager_1.ModelManager.AutoPilotModel?.GetAutoPilotState();
        this.GetItem(0)
            ?.SetUIActive(1 === e), this.GetItem(1)
            ?.SetUIActive(2 === e), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), 1 === e ?
                "AutoPilot_PilotMode" : "AutoPilot_LoopPilotMode")
    }
    async OnBeforeHideAsync() {
        await this.$pt?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    OnBeforeDestroy() {
        this.$pt?.Clear()
    }
}
exports.AutoPilotStateView = AutoPilotStateView;
//# sourceMappingURL=AutoPilotStateView.js.map
