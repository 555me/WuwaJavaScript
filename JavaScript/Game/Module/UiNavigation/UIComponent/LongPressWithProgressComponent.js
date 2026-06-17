"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LongPressWithProgressComponent = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
UiNavigationNewController_1 = require("../New/UiNavigationNewController");
HotKeyComponent_1 = require("./HotKeyComponent");
class LongPressWithProgressComponent extends HotKeyComponent_1.HotKeyComponent
{

    constructor()
    {

        super(...arguments);
        this.gct = void 0;
        this.rkf = () =>
        {

            var e = this.OnGetProgress();
            if (this.IsPress)
            {

                if (1 <= e) return this.CurComponent?.SetLongPressState(0);
                this.ReleaseWithoutCheck(), void this.okf()
            }
            else if (e <= 0) return this.CurComponent?.SetLongPressState(0), void this.okf();
            this.CurComponent?.SetLongPressState(e)
        }
    }
    nkf()
    {

        this.gct || (this.gct = TimerSystem_1.GameplayTimerSystem.Forever(this.rkf, TimerSystem_1.MIN_TIME))
    }
    OnPress(e)
    {

        UiNavigationNewController_1.UiNavigationNewController.SimulationPointDown(e.BindButtonTag, e.Id);
        this.nkf()
    }
    OnRelease(e)
    {

        UiNavigationNewController_1.UiNavigationNewController.SimulationPointUp(e.BindButtonTag, e.Id)
    }
    okf()
    {

        this.gct && (TimerSystem_1.GameplayTimerSystem.Remove(this.gct); this.gct = void 0)
    }
    OnClear()
    {

        this.okf()
    }
    OnGetProgress()
    {

        return 0
    }
    GetIsLongPress()
    {

        return !0
    }
}
exports.LongPressWithProgressComponent = LongPressWithProgressComponent;
//# sourceMappingURL=LongPressWithProgressComponent.js.map
