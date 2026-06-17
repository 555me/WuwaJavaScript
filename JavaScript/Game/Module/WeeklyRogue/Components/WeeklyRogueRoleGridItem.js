"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueRoleGridItem = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class WeeklyRogueRoleGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    OnRefresh(e, o, t) {
        var r = e.GetDataId(),
            d = ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(r),
            i = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(r),
            d = {
                Type: 2,
                ItemConfigId: r,
                SkinId: e.GetRoleSkinId(),
                BottomTextId: e.IsTrialRole() ? "WeRougeFormationMissingRole" : "Text_LevelShow_Text",
                BottomTextParameter: e.IsTrialRole() ? void 0 : [e.GetLevelData()
                    .GetLevel()
                ],
                Index: 0 < d ? d : void 0,
                ElementId: e.GetRoleConfig()
                    .ElementId,
                IsDisable: e.IsTrialRole(),
                Data: e,
                SkillBranchIndex: -1 < i ? i : void 0
            },
            e = (this.SetUseFixedAsync(!0), this.Apply(d), ModelManager_1.ModelManager.RoleSelectModel
                .SelectedRoleSet.has(r));
        this.SetSelected(e, !0)
    }
    OnSelected(e) {
        this.SetSelected(!0)
    }
    OnDeselected(e) {
        this.SetSelected(!1)
    }
    OnForceSelected(e) {
        this.SetSelected(e, !0)
    }
    GetKey(e, o) {
        return e.GetDataId()
    }
}
exports.WeeklyRogueRoleGridItem = WeeklyRogueRoleGridItem;
//# sourceMappingURL=WeeklyRogueRoleGridItem.js.map
