"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonSwitchItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../Base/UiPanelBase");
class CommonSwitchItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.P61 = void 0, this.Yai = t => {
            this.P61?.(t)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Yai]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .SetToggleGroup(void 0)
    }
    SetToggleState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleStateForce(t, !1)
    }
    SetOnStateChangedCallback(t) {
        this.P61 = t
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        if (t && !(t.length <= 0) && "SwitchItem" === t[0]) {
            var t = this.GetExtendToggle(0)
                .GetRootComponent(),
                e = this.GetRootItem();
            if (t && e) return [t, e]
        }
    }
}
exports.CommonSwitchItem = CommonSwitchItem;
//# sourceMappingURL=CommonSwitchItem.js.map
