"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachineCountDownView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class DollGrabMachineCountDownView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Pxf = void 0;
        this.xU0 = e =>
        {
            this.UiViewSequence?.IsInSequence() && this.UiViewSequence?.StopSequenceByKey("Start")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    OnBeforeShow()
    {
        this.Pxf = this.GetItem(0);
        this.Pxf?.SetAnchorOffsetY(0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.xU0)
    }
    OnAfterPlayStartSequence()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineEndCoolDown), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEnd; this.xU0);
        this.CloseMe()
    }
}
exports.DollGrabMachineCountDownView = DollGrabMachineCountDownView;
//# sourceMappingURL=DollGrabMachineCountDownView.js.map
