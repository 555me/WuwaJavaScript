"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BabelTowerPreTeamItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    MediumItemGrid_1 = require("../../../../Common/MediumItemGrid/MediumItemGrid"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class BabelTowerPreTeamItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Vlo = [], this.fGt = void 0, this.OnClickCallback = void 0, this.N8e = e => {
            this.qA_()
                ?.SetToggleStateForce(1), this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex, this
                    .DisplayIndex, !1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync();
        for (let e = 2; e <= 4; e++) {
            var t = new MediumItemGrid_1.MediumItemGrid;
            t.Initialize(this.GetItem(e)
                .GetOwner()), t.SetToggleInteractive(!1), this.Vlo.push(t)
        }
        this.qA_()
            .bLockStateOnSelect = !1
    }
    qA_() {
        return this.GetExtendToggle(0)
    }
    Refresh(s) {
        const o = (this.fGt = s)
            .GetRoleIdListWithTrial(!1);
        this.Vlo.forEach((e, t) => {
                var i, r, t = o[t];
                t ? (i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t), r = ModelManager_1
                    .ModelManager.RoleModel.GetRoleCurrentBranchIndex(t), t = {
                        Type: 2,
                        ItemConfigId: t,
                        SkinId: s.GetRoleDataById(t)
                            ?.RoleSkinId ?? 0,
                        BottomTextId: "Text_LevelShow_Text",
                        BottomTextParameter: [i.GetLevelData()
                            .GetLevel()
                        ],
                        ElementId: i.GetRoleConfig()
                            .ElementId,
                        IsTrialRoleVisible: i.IsTrialRole(),
                        SkillBranchIndex: -1 < r ? r : void 0
                    }, e.Apply(t)) : e.Apply({
                    Type: 6
                })
            }), this.GetText(1)
            .SetText(s.FormationId.toString())
    }
    OnSelected(e) {
        this.qA_()
            ?.SetToggleStateForce(1), this.OnClickCallback?.(this.fGt, this.GridIndex)
    }
    OnDeselected(e) {
        this.qA_()
            ?.SetToggleStateForce(0)
    }
    ForceSetSelected(e) {
        this.qA_()
            ?.SetToggleStateForce(e ? 1 : 0, !1)
    }
}
exports.BabelTowerPreTeamItem = BabelTowerPreTeamItem;
//# sourceMappingURL=BabelTowerPreTeamItem.js.map
