"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BabelTowerTeamRoleItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class BabelTowerTeamRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.kwt = 0, this.Hnv = !1, this.xnv = e => {
            0 === this.kwt || (ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.kwt)
                ?.GetRoleId() ?? this.kwt) !== (ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)
                ?.GetRoleId() ?? e) && this.kwt !== e || this.jnv(this.kwt)
        }
    }
    OnBeforeShow() {
        this.Hnv || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchChanged, this.xnv),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, this
                .xnv), this.Hnv = !0)
    }
    OnBeforeHide() {
        this.Hnv && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchChanged, this
            .xnv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnRoleSkillBranchInGamePlayChanged, this.xnv), this.Hnv = !1)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UISprite]
        ]
    }
    Refresh(e, t, i) {
        var r;
        0 === (this.kwt = e) ? (this.GetTexture(2)
            .SetUIActive(!1), this.GetSprite(3)
            .SetUIActive(!1)) : (this.GetTexture(2)
            .SetUIActive(!0), r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e), this
            .SetRoleIcon(r.RoleHeadIconCircle, this.GetTexture(2), e), this.jnv(e))
    }
    jnv(e) {
        var t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)
            ?.GetRoleId() ?? e,
            t = ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(t);
        this.GetSprite(3)
            .SetUIActive(t), t && (t = 0 === ModelManager_1.ModelManager.RoleModel
                .GetRoleSkillBranchIndexInCurrentGamePlay(e), e = UE.Rotator.MakeFromEuler(new UE.Vector(0, t ?
                    0 : 180, 0)), this.GetSprite(3)
                .SetUIRelativeRotation(e))
    }
}
exports.BabelTowerTeamRoleItem = BabelTowerTeamRoleItem;
//# sourceMappingURL=BabelTowerTeamRoleItem.js.map
