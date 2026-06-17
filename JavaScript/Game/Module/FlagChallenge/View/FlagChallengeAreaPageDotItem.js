"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeAreaPageDotItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class FlagChallengeAreaPageDotItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .SetSelfInteractive(!1)
    }
    Refresh(e, t, r) {
        var s = this.GetExtendToggle(0),
            e = e.IsHighlight ? 1 : 0;
        s.SetToggleStateForce(e)
    }
}
exports.FlagChallengeAreaPageDotItem = FlagChallengeAreaPageDotItem;
//# sourceMappingURL=FlagChallengeAreaPageDotItem.js.map
