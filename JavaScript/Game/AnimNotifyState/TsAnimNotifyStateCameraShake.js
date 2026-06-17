"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    CameraUtility_1 = require("../Camera/CameraUtility"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    CharacterUtils_1 = require("../NewWorld/Character/CharacterUtils"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifyStateCameraShake extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.震动配置 = void 0, this.ExcludeTag = new UE.GameplayTagContainer, this
            .CameraShakeInstanceIdMap = new Map, this.PlayingForceFeedback = new Set
    }
    Constructor() {
        this.CameraShakeInstanceIdMap = new Map, this.PlayingForceFeedback = new Set
    }
    K2_NotifyBegin(e, r, t) {
        var a, o = e.GetOwner();
        return (o instanceof TsBaseCharacter_1.default || o instanceof TsBaseVehicle_1.default) && !!(a =
                ModelManager_1.ModelManager.CreatureModel.GetEntityById(o.EntityId))
            ?.Valid && !(!CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(a) || !
                CameraUtility_1.CameraUtility.CheckCameraShakeCondition(a) || 0 !== ControllerHolder_1
                .ControllerHolder.CameraController.MainModel.CameraMode || !ControllerHolder_1.ControllerHolder
                .CameraController.GetMainPlayerCameraManager()
                ?.IsValid() || ((o.GetEntityNoBlueprint()
                        ?.GetComponent(221))
                    ?.HasAnyTagContainer(this.ExcludeTag) ? (this.PlayingForceFeedback.add(e),
                        ControllerHolder_1.ControllerHolder.CameraController.PlayForceFeedbackFromCameraShake(
                            this.震动配置)) : ((a = this.CameraShakeInstanceIdMap.get(e)) && ControllerHolder_1
                        .ControllerHolder.CameraController.StopCameraShake(a, !0), this.CameraShakeInstanceIdMap
                        .set(e, ControllerHolder_1.ControllerHolder.CameraController.PlayCameraShake(this.震动配置,
                            ControllerHolder_1.ControllerHolder.CameraController.MainModel.ShakeModify, 0,
                            void 0, !0, !0))), 0))
    }
    K2_NotifyEnd(e, r) {
        var t = this.CameraShakeInstanceIdMap.get(e);
        return void 0 !== t && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(t, !0),
            this.CameraShakeInstanceIdMap.delete(e)), this.PlayingForceFeedback.has(e) && (
            ControllerHolder_1.ControllerHolder.CameraController.StopForceFeedbackFromCameraShake(this
            .震动配置), this.PlayingForceFeedback.delete(e)), !0
    }
    GetNotifyName() {
        return "相机震屏ANS"
    }
}
exports.default = TsAnimNotifyStateCameraShake;
//# sourceMappingURL=TsAnimNotifyStateCameraShake.js.map
