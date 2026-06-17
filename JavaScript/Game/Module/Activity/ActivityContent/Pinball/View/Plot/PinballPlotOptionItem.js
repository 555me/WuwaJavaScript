"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballPlotOptionItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballPlotOptionItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.CTC = () => {
            this.Pe && this.Pe.OptionDelegate(this.Pe.OptionIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.CTC]
        ]
    }
    Refresh(t, i, r) {
        this.Pe = t;
        var e = ConfigManager_1.ConfigManager.PinballConfig.CovertOptionIndexToText(t.OptionIndex),
            e = (this.GetText(1)
                .SetText(e), t.OptionText),
            t = e.TextKey ?? "",
            e = e.Params ?? [];
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t, ...e)
    }
}
exports.PinballPlotOptionItem = PinballPlotOptionItem;
//# sourceMappingURL=PinballPlotOptionItem.js.map
