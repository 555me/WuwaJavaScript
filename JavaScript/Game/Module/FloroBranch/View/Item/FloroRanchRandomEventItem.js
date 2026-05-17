"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchRandomEventItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class FloroRanchRandomEventItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.NTt = void 0, this.RDu = 0, this.kqe = () => {
            this.NTt(this.GridIndex, this.RDu)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(t, e, i) {
        this.RDu = t;
        var t = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchWeeklyChoiceById(this.RDu);
        t ? (t = t.Desc) && "" !== t ? this.GetText(1)?.ShowTextNew(t) : this.GetText(1)?.SetText(this.RDu.toString()) : this.GetText(1)?.ShowTextNew("Farm_Skip")
    }
    BindClickCallback(t) {
        this.NTt = t
    }
    OnSelected(t) {
        this.GetExtendToggle(0).SetToggleStateForce(1)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0).SetToggleStateForce(0)
    }
}
exports.FloroRanchRandomEventItem = FloroRanchRandomEventItem;
//# sourceMappingURL=FloroRanchRandomEventItem.js.map