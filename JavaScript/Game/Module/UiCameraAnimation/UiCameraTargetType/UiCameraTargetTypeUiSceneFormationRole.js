"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiCameraTargetTypeUiSceneFormationRole = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    UiCameraTargetTypeBase_1 = require("./UiCameraTargetTypeBase");
class UiCameraTargetTypeUiSceneFormationRole extends UiCameraTargetTypeBase_1.UiCameraTargetTypeBase {
    GetTargetActor(e) {
        return UiSceneManager_1.UiSceneManager.GetCurrentSelectFormationRoleActor()
    }
    GetTargetBodyKey() {
        var e = UiSceneManager_1.UiSceneManager.GetCurrentSelectFormationRoleActor();
        if (e) {
            var e = e.Model?.CheckGetComponent(13),
                a = e.RoleConfigId,
                e = e.RoleSkinId,
                a = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(a);
            if (a) return e <= 0 ? a.RoleBody : ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(e)
                .GetRoleBody()
        }
    }
    GetTargetSkeletalMesh(e) {
        var a = UiSceneManager_1.UiSceneManager.GetCurrentSelectFormationRoleActor();
        if (a) return (a.Model?.CheckGetComponent(1))
            ?.MainMeshComponent
    }
}
exports.UiCameraTargetTypeUiSceneFormationRole = UiCameraTargetTypeUiSceneFormationRole;
//# sourceMappingURL=UiCameraTargetTypeUiSceneFormationRole.js.map
