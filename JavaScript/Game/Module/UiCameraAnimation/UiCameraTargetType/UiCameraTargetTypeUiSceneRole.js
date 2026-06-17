"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.UiCameraTargetTypeUiSceneRole = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiSceneManager_1 = require("../../UiComponent/UiSceneManager");
UiCameraTargetTypeBase_1 = require("./UiCameraTargetTypeBase");
class UiCameraTargetTypeUiSceneRole extends UiCameraTargetTypeBase_1.UiCameraTargetTypeBase
{

    GetTargetActor()
    {

        return UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor()
    }
    GetTargetBodyKey()
    {

        var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        if (e)
        {

            var a = e.Model?.GetComponent(17);
            if (a)
            {

                a = a.GetCurrentMorphData();
                if (a) return a.RoleBody
            }
            a = e.Model?.CheckGetComponent(13);
            e = a.RoleConfigId;
            a = a.RoleSkinId;
            e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
            if (e) return a <= 0 ? e.RoleBody : ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(a).GetRoleBody()
        }
    }
    GetTargetSkeletalMesh()
    {

        var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        if (e) return (e.Model?.CheckGetComponent(1))?.MainMeshComponent
    }
}
exports.UiCameraTargetTypeUiSceneRole = UiCameraTargetTypeUiSceneRole;
//# sourceMappingURL=UiCameraTargetTypeUiSceneRole.js.map
