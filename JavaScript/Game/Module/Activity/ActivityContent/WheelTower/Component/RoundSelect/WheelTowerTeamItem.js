"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleItem = exports.WheelTowerTeamItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    TowerData_1 = require("../../../../../TowerDetailUi/TowerData"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
class WheelTowerTeamItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Mrf = void 0, this.ClickCallback = void 0, this.eTt = () => {
            this.ClickCallback?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.eTt]
        ]
    }
    OnStart() {
        this.Mrf = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), () => new RoleItem)
    }
    Refresh(e) {
        this.Mrf?.RefreshByData(e);
        e = ModelManager_1.ModelManager.WheelTowerModel.CheckCurrentSelectConflict();
        let t = !1;
        e.forEach(e => {
                0 < ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo.GetRoleEnergy(e
                    .RoleId) && (t = !0)
            }), this.GetItem(3)
            ?.SetUIActive(t)
    }
}
exports.WheelTowerTeamItem = WheelTowerTeamItem;
class RoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.IsOnlyShowIcon = !1, this.CanClick = !0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    Refresh(t, e, i) {
        var r = t.RoleId,
            s = 0 < r;
        if (this.GetTexture(1)
            ?.SetUIActive(s), this.GetItem(2)
            ?.SetUIActive(s && !this.IsOnlyShowIcon), this.GetText(3)
            ?.SetUIActive(s), this.GetItem(4)
            ?.SetUIActive(s && !this.IsOnlyShowIcon), this.GetItem(5)
            ?.SetUIActive(s), this.GetItem(6)
            ?.SetUIActive(!s && this.CanClick), this.GetItem(7)
            ?.SetUIActive(s && !this.IsOnlyShowIcon), this.GetItem(8)
            ?.SetUIActive(!s && !this.CanClick), s) {
            var s = ModelManager_1.ModelManager.WheelTowerModel,
                a = s.TryGetRealRoleId(r);
            let e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(r)
                .SkinId;
            var o = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(r),
                o = (o && (e = o.GetRoleSkinId()), ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e)
                    .Card);
            this.SetTextureShowUntilLoaded(o, this.GetTexture(1)), this.GetItem(9)
                ?.SetUIActive(0 < t.RoleId && -1 < t.SkillBranchIndex), this.XxC(0 === t.SkillBranchIndex),
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 95, "[玩法技能分支] BossRushItem刷新角色技能分支", [
                    "roleId", r
                ], ["skillBranchIndex", t.SkillBranchIndex]), this.IsOnlyShowIcon || (o = s.SelectedEnergyInfo
                    .GetRoleEnergy(a), (t = this.GetText(3))
                    ?.SetText(o.toString()), t?.SetChangeColor(o <= 0, TowerData_1.redColor), t = s
                    .IsEnhanceRole(a), this.GetItem(4)
                    ?.SetUIActive(t), o = void 0 !== s.CheckConflict(r), this.GetItem(7)
                    ?.SetUIActive(o))
        } else this.GetItem(9)
            ?.SetUIActive(!1)
    }
    XxC(e) {
        var t = this.GetItem(9),
            e = UE.Rotator.MakeFromEuler(new UE.Vector(0, e ? 0 : 180, 0));
        t.SetUIRelativeRotation(e)
    }
}
exports.RoleItem = RoleItem;
//# sourceMappingURL=WheelTowerTeamItem.js.map
