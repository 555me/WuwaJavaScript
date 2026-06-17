"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TsBaseVehicle_1 = require("../../NewWorld/Vehicle/TsBaseVehicle");
class AnimNotifyDeadEyeModeShowShooter extends UE.KuroAnimNotify {
    Constructor() {}
    K2_Notify(e, t) {
        return !!e.IsVisible() && ((e = e.GetOwner()) instanceof TsBaseVehicle_1.default && EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnDeadEyeModeShowShooter, e.EntityId), !0)
    }
}
exports.default = AnimNotifyDeadEyeModeShowShooter;
//# sourceMappingURL=AnimNotifyDeadEyeModeShowShooter.js.map
