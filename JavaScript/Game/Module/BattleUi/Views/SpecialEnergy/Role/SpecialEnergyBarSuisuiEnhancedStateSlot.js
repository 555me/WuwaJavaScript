"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarSuisuiEnhancedStateSlot = void 0;
const SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarSuisuiEnhancedStateSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{
    OnStart()
    {
        super.OnStart();
        for (const e of this.SlotItemList) e.SetFullEffectPercent(1)
    }
}
exports.SpecialEnergyBarSuisuiEnhancedStateSlot = SpecialEnergyBarSuisuiEnhancedStateSlot;
//# sourceMappingURL=SpecialEnergyBarSuisuiEnhancedStateSlot.js.map
