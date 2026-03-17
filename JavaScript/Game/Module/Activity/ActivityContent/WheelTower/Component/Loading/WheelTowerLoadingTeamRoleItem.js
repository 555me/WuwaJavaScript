"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerLoadingTeamRoleItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    WheelTowerDefine_1 = require("../../WheelTowerDefine");
class WheelTowerLoadingTeamRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.iYg = void 0, this.dTC = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText]
        ]
    }
    Refresh(e, i, r) {
        var t = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e),
            t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t),
            a = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(e);
        this.iYg = t, this.dTC = a;
        let o = 0;
        o = a ? ConfigManager_1.ConfigManager.TrialRoleConfig.GetTrialRoleConfig(e)?.Level ?? WheelTowerDefine_1.TEMPLATE_ROLE_LEVEL : t.GetLevelData().GetLevel();
        var a = t.GetRoleConfig(),
            e = a.ElementId,
            t = ConfigManager_1.ConfigManager.CommonConfig.GetElementConfig(e),
            t = (t && (e = t.Icon5, this.SetTextureShowUntilLoaded(e, this.GetTexture(2))), r + 1),
            e = StringUtils_1.StringUtils.Format("T_WheelTowerLoadingTeamNum{0}", t.toString()),
            r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.SetTextureShowUntilLoaded(r, this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "Text_LevelShow_Text", o), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), a.Name)
    }
    async RefreshRoleSkinAsync() {
        var i = this.iYg;
        if (i) {
            var r = i.GetRoleConfig(),
                i = i.GetRoleSkinId(),
                t = this.dTC;
            let e = "";
            e = (!t && i ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i) : r).FormationRoleCard, await this.SetTextureAsync(e, this.GetTexture(0))
        }
    }
}
exports.WheelTowerLoadingTeamRoleItem = WheelTowerLoadingTeamRoleItem;
//# sourceMappingURL=WheelTowerLoadingTeamRoleItem.js.map