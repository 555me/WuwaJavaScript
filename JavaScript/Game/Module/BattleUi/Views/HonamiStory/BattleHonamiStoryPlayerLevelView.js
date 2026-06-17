"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleHonamiStoryPlayerLevelView = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
class BattleHonamiStoryPlayerLevelView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0
    }
    RefreshLevel(e, t, i = !1) {
        this.GetText(0)
            .SetText(t.toString()), !i && e !== t && this.$pt && (this.$pt.StopPrevSequence(!1, !0), this.$pt
                .PlaySequencePurely(t < e ? "Down" : "Upd"))
    }
}
exports.BattleHonamiStoryPlayerLevelView = BattleHonamiStoryPlayerLevelView;
//# sourceMappingURL=BattleHonamiStoryPlayerLevelView.js.map
