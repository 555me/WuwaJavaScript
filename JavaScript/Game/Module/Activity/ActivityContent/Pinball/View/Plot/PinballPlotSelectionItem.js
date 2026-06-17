"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballPlotSelectionItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class PinballPlotSelectionItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.CTC = () => {
            this.Pe && this.Pe.OptionDelegate(this.Pe.OptionIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.CTC]
        ]
    }
    Refresh(e) {
        this.Pe = e;
        e = ConfigManager_1.ConfigManager.PinballConfig.CovertOptionIndexToText(e.OptionIndex);
        this.GetText(1)
            .SetText(e)
    }
}
exports.PinballPlotSelectionItem = PinballPlotSelectionItem;
//# sourceMappingURL=PinballPlotSelectionItem.js.map
