"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifyDisableEntity extends TsAnimNotifyBase_1.default {
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, r) {
        var e = e.GetOwner();
        return !(!e || !(e instanceof TsBaseCharacter_1.default || e instanceof TsBaseVehicle_1.default) || !(
                e = e.GetEntityNoBlueprint())
            ?.Valid || (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1,
                "TsAnimNotifyDisableEntity", !0), 0))
    }
    GetNotifyName() {
        return "关闭自身实体"
    }
}
exports.default = TsAnimNotifyDisableEntity;
//# sourceMappingURL=TsAnimNotifyDisableEntity.js.map
