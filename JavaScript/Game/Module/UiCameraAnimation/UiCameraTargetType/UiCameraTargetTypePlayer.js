"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiCameraTargetTypePlayer = void 0;
const UE = require("ue"),
    Global_1 = require("../../../Global"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiCameraTargetTypeBase_1 = require("./UiCameraTargetTypeBase");
class UiCameraTargetTypePlayer extends UiCameraTargetTypeBase_1.UiCameraTargetTypeBase {
    GetTargetActor() {
        return ControllerHolder_1.ControllerHolder.CharacterController.GetActor(ModelManager_1.ModelManager
            .SceneTeamModel.GetCurrentEntity)
    }
    GetTargetBodyKey() {
        if (this.JXm()) return "Motor";
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem;
        if (e) {
            e = e.GetConfigId, e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
            if (e) return e.RoleBody
        }
    }
    GetTargetSkeletalMesh() {
        var e = ControllerHolder_1.ControllerHolder.CharacterController.GetActor(ModelManager_1.ModelManager
            .SceneTeamModel.GetCurrentEntity);
        if (e) return e.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass())
    }
    JXm() {
        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return !(!e || !(e = e.Entity.CheckGetComponent(246)) || !e.VehicleEntity?.Valid || "Motorcycle" !== e
            .VehicleType)
    }
}
exports.UiCameraTargetTypePlayer = UiCameraTargetTypePlayer;
//# sourceMappingURL=UiCameraTargetTypePlayer.js.map
