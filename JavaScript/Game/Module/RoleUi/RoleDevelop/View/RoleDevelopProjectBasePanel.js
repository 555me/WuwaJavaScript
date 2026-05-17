"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectBasePanel = void 0;
const UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence");
class RoleDevelopProjectBasePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.ViewModelProvider = void 0, this.UiViewSequence = void 0
    }
    OnBeforeCreateImplement() {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this.UiViewSequence)
    }
    RefreshView(e, i = !1) {
        this.Data = e, this.OnRefreshView(i)
    }
    SetViewModelProvider(e) {
        this.ViewModelProvider = e
    }
    PlaySequenceByName(e, i = !1) {
        this.UiViewSequence?.PlayOrReplaySequenceByName(e, i)
    }
    StopSequenceByName(e, i = !1, s = !1) {
        this.UiViewSequence?.StopSequenceByKey(e, i, s)
    }
}
exports.RoleDevelopProjectBasePanel = RoleDevelopProjectBasePanel;
//# sourceMappingURL=RoleDevelopProjectBasePanel.js.map