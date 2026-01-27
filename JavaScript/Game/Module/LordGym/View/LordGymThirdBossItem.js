"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymThirdBossItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LordGymLordEntranceItem_1 = require("./LordGymLordEntranceItem");
class LordGymThirdBossItem extends LordGymLordEntranceItem_1.LordGymLordEntranceItem {
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos.push([4, UE.UIItem]), this.ComponentRegisterInfos.push([5, UE.UIItem]), this.ComponentRegisterInfos.push([6, UE.UIItem])
    }
    Refresh(e, r, s) {
        var t;
        0 === e ? (this.GetItem(6)?.SetUIActive(!0), this.GetItem(5)?.SetUIActive(!1), this.GetExtendToggle(3)?.SetToggleStateForce(2)) : (this.GetItem(6)?.SetUIActive(!1), this.GetItem(5)?.SetUIActive(!0), t = ModelManager_1.ModelManager.LordGymModel.GetLordGymEntranceWithNewTag(), this.GetItem(4)?.SetUIActive(t.includes(e)), super.Refresh(e, r, s))
    }
}
exports.LordGymThirdBossItem = LordGymThirdBossItem;
//# sourceMappingURL=LordGymThirdBossItem.js.map