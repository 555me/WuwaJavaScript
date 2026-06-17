"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarLuhesSlot = void 0;
const SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarLuhesSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot {
    constructor() {
        super(...arguments), this.UIC = !1
    }
    SwitchKeyItem(t) {
        t && (this.Config = t, this.KeyItem?.SetConfig(t), this.AttributeId = t.AttributeId, this
            .MaxAttributeId = t.MaxAttributeId, this.RemoveEvents(), this.AddEvents(), this
            .OnAttributeChanged(), this.ClearAllTagCountChangedCallback(), this.InitKeyEnableTag(), this
            .KeyItem?.SwitchToKeyInfoList(t.KeyInfoList), this.KeyItem?.RefreshKeyEnable(this
            .GetKeyEnable(), !1))
    }
    SetBarState(t = !1) {
        this.UIC = t, this.RefreshBarPercent()
    }
    RefreshBarPercent(t = !1) {
        var s = this.PercentMachine.GetCurPercent(),
            e = this.GetKeyEnable();
        for (let t = 0; t < this.SlotItemList.length; t++) this.SlotItemList[t].UpdatePercent(s * this.SlotNum -
            t, this.UIC);
        this.KeyItem?.RefreshKeyEnable(e, t)
    }
}
exports.SpecialEnergyBarLuhesSlot = SpecialEnergyBarLuhesSlot;
//# sourceMappingURL=SpecialEnergyBarLuhesSlot.js.map
