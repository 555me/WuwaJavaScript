"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LongPressWithProgressComponent = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    UiNavigationNewController_1 = require("../New/UiNavigationNewController"),
    HotKeyComponent_1 = require("./HotKeyComponent");
class LongPressWithProgressComponent extends HotKeyComponent_1.HotKeyComponent {
    constructor() {
        super(...arguments), this.gct = void 0, this.ikf = () => {
            var e = this.OnGetProgress();
            if (this.IsPress) {
                if (1 <= e) return this.CurComponent?.SetLongPressState(0), this.ReleaseWithoutCheck(), void this.rkf()
            } else if (e <= 0) return this.CurComponent?.SetLongPressState(0), void this.rkf();
            this.CurComponent?.SetLongPressState(e)
        }
    }
    okf() {
        this.gct || (this.gct = TimerSystem_1.GameplayTimerSystem.Forever(this.ikf, TimerSystem_1.MIN_TIME))
    }
    OnPress(e) {
        UiNavigationNewController_1.UiNavigationNewController.SimulationPointDown(e.BindButtonTag), this.okf()
    }
    OnRelease(e) {
        UiNavigationNewController_1.UiNavigationNewController.SimulationPointUp(e.BindButtonTag)
    }
    rkf() {
        this.gct && (TimerSystem_1.GameplayTimerSystem.Remove(this.gct), this.gct = void 0)
    }
    OnClear() {
        this.rkf()
    }
    OnGetProgress() {
        return 0
    }
    GetIsLongPress() {
        return !0
    }
}
exports.LongPressWithProgressComponent = LongPressWithProgressComponent;
//# sourceMappingURL=LongPressWithProgressComponent.js.map