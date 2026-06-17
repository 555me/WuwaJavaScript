"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryPollutionLevelUpdateView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class HonamiStoryPollutionLevelUpdateView extends UiViewBase_1.UiViewBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        var e = this.OpenParam;
        this.GetText(0)
            .SetText(e.PollutionLevel.toString()), this.GetText(1)
            .SetText(e.MonsterIncreaseLevel.toString()), TimerSystem_1.GameplayTimerSystem.Delay(() => {
                this.CloseMe()
            }, 3500)
    }
}
exports.HonamiStoryPollutionLevelUpdateView = HonamiStoryPollutionLevelUpdateView;
//# sourceMappingURL=HonamiStoryPollutionLevelUpdateView.js.map
