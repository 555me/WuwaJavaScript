"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrArchiveMenuItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class InfrArchiveMenuItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.SelectedCallBack = void 0, this.Bke = t => {
            1 === t ? this.SelectedCallBack(this.Pe.CardType) : this.GetExtendToggle(0)
                .SetToggleState(1, !1)
        }
    }
    get CardType() {
        return this.Pe.CardType
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Bke]
        ]
    }
    Refresh(t) {
        this.Pe = t, this.GetText(1)
            .ShowTextNew(t.DesText)
    }
    SetToggleClickCb(t) {
        this.SelectedCallBack = t
    }
    SetToggleSelected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(t)
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var e = this.GetExtendToggle(0)
            ?.GetRootComponent();
        return e ? [e, e] : void 0
    }
}
exports.InfrArchiveMenuItem = InfrArchiveMenuItem;
//# sourceMappingURL=InfrArchiveMenuItem.js.map
