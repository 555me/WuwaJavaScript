"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayDropItemFxView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    DropCatchGameplayPoolPanelBase_1 = require("./DropCatchGameplayPoolPanelBase"),
    RECYCLE_TIME = 2e3;
class DropCatchGameplayDropItemFxView extends DropCatchGameplayPoolPanelBase_1.DropCatchGameplayPoolPanelBase {
    constructor() {
        super(...arguments), this.TDe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UINiagara],
            [1, UE.UINiagara],
            [2, UE.UINiagara],
            [3, UE.UINiagara]
        ]
    }
    OnBeforeShow() {
        this.jm(), this.GetUiNiagara(0)
            ?.SetUIActive(!1), this.GetUiNiagara(1)
            ?.SetUIActive(!1), this.GetUiNiagara(2)
            ?.SetUIActive(!1), this.GetUiNiagara(3)
            ?.SetUIActive(!1);
        var e = this.OpenParam;
        switch (this.InitPos(e.Pos), e.Type) {
            case 0:
                this.GetUiNiagara(0)
                    ?.SetUIActive(!0);
                break;
            case 1:
                this.GetUiNiagara(1)
                    ?.SetUIActive(!0);
                break;
            case 2:
                this.GetUiNiagara(2)
                    ?.SetUIActive(!0);
                break;
            case 3:
                this.GetUiNiagara(3)
                    ?.SetUIActive(!0)
        }
        this.TDe = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.OnRecycle?.(this)
        }, RECYCLE_TIME)
    }
    InitPos(e) {
        this.GetRootItem()
            .SetAnchorOffset(e.ToUeVector2D(!0))
    }
    jm() {
        TimerSystem_1.GameplayTimerSystem.Has(this.TDe) && TimerSystem_1.GameplayTimerSystem.Remove(this.TDe),
            this.TDe = void 0
    }
    OnBeforeDestroy() {
        this.jm()
    }
}
exports.DropCatchGameplayDropItemFxView = DropCatchGameplayDropItemFxView;
//# sourceMappingURL=DropCatchGameplayDropItemFxView.js.map
