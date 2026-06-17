"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachineCountDownView = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LevelSequencePlayer_1 = require("../../../Module/Common/LevelSequencePlayer");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class DollGrabMachineCountDownView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0
    }
    OnBeforeShow()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.RootItem?.SetUIActive(!1);
        this.$pt?.PlayLevelSequenceByName("Start"), TimerSystem_1.TimerSystem.Delay(() =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown)
        }, 3e3)
    }
}
exports.DollGrabMachineCountDownView = DollGrabMachineCountDownView;
//# sourceMappingURL=DollGrabMachineCountDownView.js.map
