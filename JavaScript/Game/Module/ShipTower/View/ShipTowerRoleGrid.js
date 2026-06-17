"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShipTowerRoleGrid = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class ShipTowerRoleGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.IsHighlightIndex = void 0
    }
    OnRefresh(e, o, r) {
        var t = e.GetLevelData(),
            i = e.GetDataId(),
            d = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(i),
            t = {
                Type: 2,
                ItemConfigId: i,
                SkinId: e.GetRoleSkinId(),
                IsTrialRoleVisible: e.IsTrialRole(),
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [t.GetLevel()],
                ElementId: e.GetRoleConfig()
                    .ElementId,
                Data: e,
                IsRecommendVisible: !1,
                HalfAreaInfo: ModelManager_1.ModelManager.ShipTowerModel.GetAllTeamRoleData(i),
                SkillBranchIndex: -1 < d ? d : void 0
            },
            t = (this.Apply(t), e.IsTrialRole() ? this.SetLevelAndLock() : (d = !e || !ModelManager_1
                    .ModelManager.EditBattleTeamModel.CanAddRoleToEditTeam(i), this.SetLevelAndLock(void 0, d)),
                ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(i));
        this.SetSelected(t, !0)
    }
    OnForceSelected() {
        this.SetSelected(!0, !0)
    }
    OnSelected(e) {
        this.SetSelected(!0)
    }
    OnDeselected(e) {
        this.SetSelected(!1)
    }
}
exports.ShipTowerRoleGrid = ShipTowerRoleGrid;
//# sourceMappingURL=ShipTowerRoleGrid.js.map
