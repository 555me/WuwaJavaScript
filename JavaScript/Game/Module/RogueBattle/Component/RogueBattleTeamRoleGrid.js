"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleTeamRoleGrid = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class RogueBattleTeamRoleGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    OnRefresh(e, o, r) {
        var t = e.RoleData.GetDataId(),
            d = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t),
            a = d.GetRoleConfig(),
            l = ModelManager_1.ModelManager.RogueBattleModel.GetIncIdByRoleId(t),
            l = ModelManager_1.ModelManager.RogueBattleModel.GetRoleInfoById(l),
            i = ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(t),
            d = d.GetRoleSkinId(),
            l = {
                Star: l.F6n
            },
            d = {
                Type: 2,
                ItemConfigId: t,
                SkinId: d,
                Index: 0 < i ? i : void 0,
                ElementId: a.ElementId,
                FrameEffect: e.IsLinkOn,
                LvAndStar: l,
                Data: e
            },
            i = (this.Apply(d), ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(t));
        this.SetSelected(i, !0)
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
}
exports.RogueBattleTeamRoleGrid = RogueBattleTeamRoleGrid;
//# sourceMappingURL=RogueBattleTeamRoleGrid.js.map
