"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchEvolveItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LINE_ROTATOR_YAW_OFFSET = 180;
class FloroRanchEvolveItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SAu = void 0, this.cco = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [3, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.SAu = this.GetItem(2), this.SAu.SetUIActive(!1)
    }
    Refresh(e) {
        e ? (this.GetRootItem()
                .SetUIActive(!0), this.GetText(1)
                .SetText(e.CurLevel.toString()), this.GetSprite(0)
                .SetFillAmount(e.CurExp / e.ExpPerLevel), this.mco(e)) : this.GetRootItem()
            .SetUIActive(!1)
    }
    mco(t) {
        if (this.cco.length < t.ExpPerLevel)
            for (let e = this.cco.length; e < t.ExpPerLevel; e++) {
                var i = this.Bqe();
                this.cco.push(i)
            }
        var s = 360 / t.ExpPerLevel;
        for (let e = 0; e < this.cco.length; e++) {
            var r, h = this.cco[e];
            e >= t.ExpPerLevel ? h.SetUIActive(!1) : (h.SetUIActive(!0), r = new UE.Rotator(0,
                LINE_ROTATOR_YAW_OFFSET - s * e, 0), h.SetUIRelativeRotation(r))
        }
    }
    Bqe() {
        return LguiUtil_1.LguiUtil.CopyItem(this.SAu, this.GetItem(3))
    }
}
exports.FloroRanchEvolveItem = FloroRanchEvolveItem;
//# sourceMappingURL=FloroRanchEvolveItem.js.map
