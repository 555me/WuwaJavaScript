"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AstrologyDotView = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
class AstrologyDotView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this.dce = !1, this.Dzu = void 0, this.Nno = e => {
            "Close" === e && this.SetActive(!1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.$pt.BindOnEndSequenceEvent(this
            .Nno)
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0
    }
    SetDotActive(e, t = void 0) {
        e !== this.dce && (this.dce = e, this.Dzu = t, this.$pt.StopPrevSequence(!1, !0), e ? (this.SetActive(!
                0), this.$pt.PlaySequencePurely("Start"), this.$pt.PlaySequencePurely("Loop")) : this.$pt
            .PlaySequencePurely("Close"))
    }
    SetChecked(e) {
        this.GetItem(0)
            .SetUIActive(!e), this.GetItem(1)
            .SetUIActive(e)
    }
    GetPointTagId() {
        return this.Dzu
    }
}
exports.AstrologyDotView = AstrologyDotView;
//# sourceMappingURL=AstrologyDotView.js.map
