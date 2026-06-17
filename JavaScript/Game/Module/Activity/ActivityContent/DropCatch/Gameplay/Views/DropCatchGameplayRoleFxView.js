"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayRoleFxView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    GlobalData_1 = require("../../../../../../GlobalData"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    TWEENTIME = .4;
class DropCatchGameplayRoleFxView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Jna = void 0, this.uGo = void 0, this.YFo = e => {
            this.GetUiNiagara(0)
                ?.SetNiagaraVarFloat("Dissolve", e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UINiagara],
            [1, UE.UINiagara],
            [2, UE.UINiagara],
            [3, UE.UINiagara]
        ]
    }
    OnStart() {
        this.ResetView(), this.uGo = (0, puerts_1.toManualReleaseDelegate)(this.YFo)
    }
    PlayShield() {
        this.GetUiNiagara(0)
            ?.SetUIActive(!0), this.vqC(0, 1, TWEENTIME, 12)
    }
    PlayAdd() {
        this.GetUiNiagara(1)
            ?.SetUIActive(!0), this.GetUiNiagara(1)
            ?.ActivateSystem(!0)
    }
    PlayShieldEnd() {
        this.vqC(1, 0, TWEENTIME, 12, () => {
            this.GetUiNiagara(0)
                ?.SetUIActive(!1)
        })
    }
    PlaySpeedUp() {
        this.GetUiNiagara(3)
            ?.SetUIActive(!0), this.GetUiNiagara(3)
            ?.ActivateSystem(!0)
    }
    HideSpeedUp() {
        this.GetUiNiagara(3)
            ?.SetUIActive(!1)
    }
    vqC(e, t, i, s, h) {
        this.yqC(), this.Jna = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World, this.uGo, e, t, i, 0,
            s), this.Jna.OnCompleteCallBack.Bind(() => {
            h?.()
        })
    }
    yqC() {
        this.Jna && (this.Jna.Kill(), this.Jna = void 0)
    }
    OnBeforeDestroy() {
        this.yqC(), (0, puerts_1.releaseManualReleaseDelegate)(this.YFo)
    }
    ResetView() {
        this.GetUiNiagara(0)
            ?.SetUIActive(!1), this.GetUiNiagara(1)
            ?.SetUIActive(!1), this.GetUiNiagara(2)
            ?.SetUIActive(!1), this.GetUiNiagara(3)
            ?.SetUIActive(!1)
    }
}
exports.DropCatchGameplayRoleFxView = DropCatchGameplayRoleFxView;
//# sourceMappingURL=DropCatchGameplayRoleFxView.js.map
