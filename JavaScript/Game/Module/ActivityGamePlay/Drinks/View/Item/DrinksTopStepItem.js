"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksTopStepItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    DrinksUtils_1 = require("../../DrinksUtils");
class DrinksTopStepItem extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.Step = t, this.StepType = 1, this.IsEmpty = !0, this.StepType = DrinksUtils_1.DrinksUtils
            .GetStepType(this.Step)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture]
        ]
    }
    UpdateCurState(t) {
        t = t === this.Step || 2 === DrinksUtils_1.DrinksUtils.GetStepType(t) && 2 === this.StepType ? 1 : 0;
        this.GetExtendToggle(0)
            ?.SetToggleState(t), this.UpdateStepItem()
    }
    UpdateStepItem() {
        var t, i = ModelManager_1.ModelManager.DrinksModel.GetCurrentPlayData();
        1 === this.StepType ? 0 === i.DrinkBase[this.Step] ? this.SetEmpty(!0) : (this.SetEmpty(!1), t =
                ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(i.DrinkBase[this.Step]), this
                .SetTextureByPath(t.DrinkIcon, this.GetTexture(2))) : 3 === this.StepType ? 0 === i.Ornament ?
            this.SetEmpty(!0) : (this.SetEmpty(!1), t = ConfigManager_1.ConfigManager.DrinksConfig.GetOrnament(i
                .Ornament), this.SetTextureByPath(t.Icon, this.GetTexture(2))) : !i.Batching || (t = this.Step -
                2, i.Batching.length <= t) || 0 === i.Batching[t] ? this.SetEmpty(!0) : (this.SetEmpty(!1), i =
                ConfigManager_1.ConfigManager.DrinksConfig.GetBatching(i.Batching[t]), this.SetTextureByPath(i
                    .Icon, this.GetTexture(2)))
    }
    SetEmpty(t) {
        this.IsEmpty = t, this.GetTexture(1)
            ?.SetUIActive(t), this.GetTexture(2)
            ?.SetUIActive(!t)
    }
}
exports.DrinksTopStepItem = DrinksTopStepItem;
//# sourceMappingURL=DrinksTopStepItem.js.map
