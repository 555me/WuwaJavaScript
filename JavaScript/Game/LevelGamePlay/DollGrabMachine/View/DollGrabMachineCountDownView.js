"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachineCountDownView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LevelSequencePlayer_1 = require("../../../Module/Common/LevelSequencePlayer");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class DollGrabMachineCountDownView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0;
        this.Pxf = void 0;
        this.yct = e =>
        {
            "Start" === e && this.$pt && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown); this.CloseMe(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.xU0))
        };
        this.xU0 = e =>
        {
            this.$pt?.StopPlayingSequence(!1, !0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.xU0);
            this.$pt?.Clear();
            this.$pt = void 0;
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    OnBeforeShow()
    {
        this.Pxf = this.GetItem(0);
        this.Pxf?.SetAnchorOffsetY(0);
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.RootItem?.SetUIActive(!1);
        this.$pt?.PlayLevelSequenceByName("Start");
        this.$pt.BindSequenceCloseEvent(this.yct), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.xU0)
    }
}
exports.DollGrabMachineCountDownView = DollGrabMachineCountDownView;
//# sourceMappingURL=DollGrabMachineCountDownView.js.map
