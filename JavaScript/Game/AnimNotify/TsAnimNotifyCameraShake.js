"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const CameraUtility_1 = require("../Camera/CameraUtility"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    CharacterUtils_1 = require("../NewWorld/Character/CharacterUtils"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyCameraShake extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.震动配置 = void 0, this.bForSelf = !1, this.Radius = -0
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, r) {
        var a = e.GetOwner();
        return (a instanceof TsBaseCharacter_1.default || a instanceof TsBaseVehicle_1.default) && !!(a =
                ModelManager_1.ModelManager.CreatureModel.GetEntityById(a.EntityId))
            ?.Valid && !(!CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(a) || !
                CameraUtility_1.CameraUtility.CheckCameraShakeCondition(a) || 0 !== ControllerHolder_1
                .ControllerHolder.CameraController.MainModel.CameraMode || !ControllerHolder_1.ControllerHolder
                .CameraController.GetMainPlayerCameraManager()
                ?.IsValid() || (this.bForSelf ? ControllerHolder_1.ControllerHolder.CameraController
                    .PlayCameraShake(this.震动配置, ControllerHolder_1.ControllerHolder.CameraController.MainModel
                        .ShakeModify, 0, void 0, !0) : ControllerHolder_1.ControllerHolder.CameraController
                    .PlayWorldCameraShake(this.震动配置, e?.GetOwner()
                        ?.D_K2_GetActorLocation(), this.Radius, this.Radius, 1, !0), 0))
    }
    GetNotifyName() {
        return "相机震屏"
    }
}
exports.default = TsAnimNotifyCameraShake;
//# sourceMappingURL=TsAnimNotifyCameraShake.js.map
