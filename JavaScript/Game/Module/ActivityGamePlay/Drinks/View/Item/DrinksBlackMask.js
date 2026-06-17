"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksBlackMask = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class DrinksBlackMask extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        this.GetText(0)
            ?.SetUIActive(!1)
    }
    ShowBackMask(e) {
        e = ConfigManager_1.ConfigManager.DrinksConfig.GetStepConfig(e);
        return this.SetUiActive(!0), AudioSystem_1.AudioSystem.PostEvent(e.PrevMaskEvent), TimerSystem_1
            .TimerSystem.Delay(() => {
                this.HideMask()
            }, e.PrevMaskEventDelay), e.PrevMaskEventDelay / 2
    }
    HideMask() {
        this.SetUiActive(!1)
    }
}
exports.DrinksBlackMask = DrinksBlackMask;
//# sourceMappingURL=DrinksBlackMask.js.map
