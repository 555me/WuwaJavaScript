"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BabelTowerRoleGridItem = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class BabelTowerRoleGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.dFe = 0, this.Erf = void 0, this.q50 = void 0
    }
    OnStart() {
        this.BindOnCanExecuteChange(() => !1)
    }
    OnRefresh(e, t, i) {
        var o, l, r = e.RoleId;
        0 === r ? (this.Apply({
            Type: 6,
            IsClickable: !1
        }), this.SetSelected(!1, !0)) : (this.dFe = r, o = (l = ModelManager_1.ModelManager.RoleModel
                .GetRoleDataById(r))
            .GetLevelData()
            .GetLevel(), o = {
                Type: 2,
                Data: l,
                ItemConfigId: r,
                SkinId: l.GetRoleSkinId(),
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [o],
                ElementId: l.GetRoleConfig()
                    .ElementId,
                SkillBranchIndex: -1 < e.SkillBranchIndex ? e.SkillBranchIndex : void 0
            }, this.SetUseFixedAsync(!0), this.Apply(o), l = this.q50?.(r) ?? !1, this
            .GetItemGridExtendToggle()
            .SetToggleStateForce(l ? 1 : 0, !1))
    }
    SetToggleClickCallback(e) {
        this.Erf = e
    }
    SetSelectedCheckCallback(e) {
        this.q50 = e
    }
    SetCanExecuteChangeCallback(e) {
        this.BindOnCanExecuteChange(e)
    }
    OnExtendToggleClicked() {
        var e = this.GetItemGridExtendToggle()
            .GetToggleState();
        this.Erf?.(this.dFe, 1 !== e)
    }
}
exports.BabelTowerRoleGridItem = BabelTowerRoleGridItem;
//# sourceMappingURL=BabelTowerRoleGridItem.js.map
