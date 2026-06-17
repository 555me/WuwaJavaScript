"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarLinNaiSlot = void 0;
const UE = require("ue"),
    SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarLinNaiSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot {
    constructor() {
        super(...arguments), this.OwnerLogic = void 0
    }
    SwitchPointColor(e) {
        e = UE.Color.FromHex(this.Config?.PointColorList[e ? 1 : 0] ?? "ffffff");
        this.SlotItemList[0].SetPointColor(e)
    }
    SwitchKeyItem(e, t = !1) {
        e && (this.Config = e, this.KeyItem?.SetConfig(e), this.KeyItem?.SwitchToKeyInfoList(this.Config
            .KeyInfoList)), t ? (this.GetItem(0)
            ?.SetUIActive(!1), this.GetItem(1)
            ?.SetUIActive(!0), this.GetItem(2)
            ?.SetUIActive(!1)) : (this.GetItem(0)
            ?.SetUIActive(!0), this.GetItem(1)
            ?.SetUIActive(!0), this.GetItem(2)
            ?.SetUIActive(!0))
    }
    GetKeyEnable() {
        return this.OwnerLogic?.GetKeyEnable() ?? !1
    }
    RefreshKeyEnable(e, t) {
        this.KeyItem?.RefreshKeyEnable(e, t)
    }
}
exports.SpecialEnergyBarLinNaiSlot = SpecialEnergyBarLinNaiSlot;
//# sourceMappingURL=SpecialEnergyBarLinNaiSlot.js.map
