"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialEnergyBarJiaBeiLiNaMorphSlot = void 0;
const SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarJiaBeiLiNaMorphSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{

    RefreshBarPercent(e = !1)
    {

        var r = this.PercentMachine.GetCurPercent();
        this.SlotItemList[0].UpdatePercentWithFullEffect(r, r, e)
    }
}
exports.SpecialEnergyBarJiaBeiLiNaMorphSlot = SpecialEnergyBarJiaBeiLiNaMorphSlot;
//# sourceMappingURL=SpecialEnergyBarJiaBeiLiNaMorphSlot.js.map
