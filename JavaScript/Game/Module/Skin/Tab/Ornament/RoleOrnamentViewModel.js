"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleOrnamentViewModel = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
SkinViewModelBase_1 = require("../../SkinViewModelBase");
class RoleOrnamentViewModel extends SkinViewModelBase_1.ViewModelBase
{

    constructor()
    {

        super();
        this.O9m = void 0;
        this.DataMap.set(0, void 0);
        this.DataMap.set(1, void 0);
        this.DataMap.set(2, void 0)
    }
    get ViewData()
    {

        return this.O9m
    }
    Init(e)
    {

        this.O9m = e
    }
    SetSelectedOrnamentId(e, t)
    {

        this.SetData(0, e, t)
    }
    GetSelectedOrnamentId()
    {

        return this.GetData(0)
    }
    SetSelectedSkinId(e, t)
    {

        this.SetData(1, e, t)
    }
    GetSelectedSkinId()
    {

        return this.GetData(1)
    }
    SetPreSelectedOrnamentId(e, t)
    {

        this.SetData(2, e, t)
    }
    GetPreSelectedOrnamentId()
    {

        return this.GetData(2)
    }
    GetOrnamentTabCameraInputData(e, t, n)
    {

        var r = this.GetSelectedOrnamentId();
        r = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(r);
        let a = n ? r.HideUiCameraConfig : r.UiCameraConfig;
        a = a || ConfigManager_1.ConfigManager.PayShopConfig.GetBuySkinDetailRoleCameraConfigId();
        n = n ? r.HideUiCameraOffsetConfig : r.UiCameraOffsetConfig;
        return {

            DragComponent: e,
            CameraSettingConfig: ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(a),
            CameraOffsetConfig: n ? ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraOffsetConfig(n) : void 0,
            SourceLocation: t.D_K2_GetActorLocation()
        }
    }
    GetDefaultSkinId(e)
    {

        e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataList(e);
        const t = ModelManager_1.ModelManager.RoleOrnamentModel;
        n = e => 0 < t.GetSkinAllOrnaments(e.GetItemId()).length;
        var r = e.find(e => e.IsWear() && n(e));
        return (r || e.find(n) || e[0]).GetItemId()
    }
    GetDefaultOrnamentId(e)
    {

        return ModelManager_1.ModelManager.RoleOrnamentModel.GetSkinAllOrnaments(e, !0)[0]
    }
}
exports.RoleOrnamentViewModel = RoleOrnamentViewModel;
//# sourceMappingURL=RoleOrnamentViewModel.js.map
