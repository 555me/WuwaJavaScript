"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueInfoViewRoleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class WeeklyRogueInfoViewRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnSelectedCallback = void 0, this.eTt = () => {
            this.OnSelectedCallback?.(this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [5, this.eTt]
        ]
    }
    Refresh(e, r, t) {
        var i, s, o, n, a = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e);
        void 0 !== a && (this.SetRoleSkinIcon(a.GetRoleConfig()
                .RoleHeadIconBig, this.GetTexture(0), a.GetRoleSkinId()), a = a.GetRoleConfig()
            .QualityId, i = this.GetSprite(1), s = this.GetSprite(2), n = this.GetSprite(3), o =
            ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_RoleIconBgUnCheckedUnHover" +
                a), this.SetSpriteByPath(o, n, !1), o = ConfigManager_1.ConfigManager.UiResourceConfig
            .GetResourcePath("SP_RoleIconBgUnCheckedHover" + a), this.SetSpriteByPath(o, s, !1), n =
            ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_RoleIconBgChecked" + a), this
            .SetSpriteByPath(n, i, !1), this.RefreshSkillBranch(e))
    }
    OnSelected(e) {
        this.GetExtendToggle(5)
            .SetToggleState(1), e && this.OnSelectedCallback?.(this.GridIndex)
    }
    OnDeselected(e) {
        this.GetExtendToggle(5)
            .SetToggleState(0)
    }
    RefreshSkillBranch(e) {
        var r = this.GetItem(4),
            e = ModelManager_1.ModelManager.RoleModel.GetRoleCurrentBranchIndex(e);
        e < 0 ? r.SetUIActive(!1) : (r.SetUIActive(!0), e *= 180, e = UE.Rotator.MakeFromEuler(new UE.Vector(0,
            0, e)), r.SetUIRelativeRotation(e))
    }
}
exports.WeeklyRogueInfoViewRoleItem = WeeklyRogueInfoViewRoleItem;
//# sourceMappingURL=WeeklyRogueInfoViewRoleItem.js.map
