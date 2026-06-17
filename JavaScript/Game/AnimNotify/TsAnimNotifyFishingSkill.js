"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifyFishingSkill extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.SkillType = 0
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, s) {
        e = e.GetOwner();
        return e instanceof TsBaseVehicle_1.default && !!(e.VehicleActorComponent?.Entity)
            ?.Valid && (ControllerHolder_1.ControllerHolder.FishingController.BeginFishingSkill(this.SkillType),
                !0)
    }
    GetNotifyName() {
        return "捕鱼技能"
    }
}
exports.default = TsAnimNotifyFishingSkill;
//# sourceMappingURL=TsAnimNotifyFishingSkill.js.map
