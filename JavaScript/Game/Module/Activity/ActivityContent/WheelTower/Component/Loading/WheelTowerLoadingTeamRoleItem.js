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
        super(...arguments), this.tzg = void 0, this.UXC = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem]
        ]
    }
    Refresh(e, i, r) {
        var t = ModelManager_1.ModelManager.WheelTowerModel.TryGetRealRoleId(e),
            t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t),
            a = ModelManager_1.ModelManager.WheelTowerModel.IsTemplateRole(e);
        this.tzg = t, this.UXC = a;
        let o = 0;
        o = a ? ConfigManager_1.ConfigManager.TrialRoleConfig.GetTrialRoleConfig(e)
            ?.Level ?? WheelTowerDefine_1.TEMPLATE_ROLE_LEVEL : t.GetLevelData()
            .GetLevel();
        a = t.GetRoleConfig(), t = a.ElementId, t = ConfigManager_1.ConfigManager.CommonConfig.GetElementConfig(
                t), t && (t = t.Icon5, this.SetTextureShowUntilLoaded(t, this.GetTexture(2))), t = r + 1, r =
            StringUtils_1.StringUtils.Format("T_WheelTowerLoadingTeamNum{0}", t.toString()), t = ConfigManager_1
            .ConfigManager.UiResourceConfig.GetResourcePath(r), this.SetTextureShowUntilLoaded(t, this
                .GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "Text_LevelShow_Text", o),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), a.Name), r = ModelManager_1.ModelManager
            .RoleModel.GetRoleSkillBranchIndexInGamePlay(e, "WheeTowerLoading"), t = UE.Rotator.MakeFromEuler(
                new UE.Vector(0, 0 === r ? 0 : 180, 0));
        this.GetItem(5)
            ?.SetUIRelativeRotation(t), this.GetItem(5)
            ?.SetUIActive(-1 < r)
    }
    async RefreshRoleSkinAsync() {
        var i = this.tzg;
        if (i) {
            var r = i.GetRoleConfig(),
                i = i.GetRoleSkinId(),
                t = this.UXC;
            let e = "";
            e = (!t && i ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i) : r)
                .FormationRoleCard, await this.SetTextureAsync(e, this.GetTexture(0))
        }
    }
}
exports.WheelTowerLoadingTeamRoleItem = WheelTowerLoadingTeamRoleItem;
//# sourceMappingURL=WheelTowerLoadingTeamRoleItem.js.map
