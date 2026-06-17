"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevMediumItemGrid = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class RoleDevMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.dFe = 0
    }
    OnRefresh(e, t, o) {
        var i = e.GetDataId(),
            r = (this.dFe = i, ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(i, {
                ParamType: 0,
                OnlyMyRole: !0
            })),
            r = void 0 !== r,
            l = ModelManager_1.ModelManager.RoleDevModel.DevTargetRoleId === i,
            i = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(i);
        let a = {};
        a = i ? {
            Type: 2,
            Data: e,
            ItemConfigId: e.GetRoleId(),
            SkinId: e.GetRoleSkinId(),
            BottomTextId: "Text_LevelShow_Text",
            BottomTextParameter: [e.GetLevelData()
                .GetLevel()
            ],
            IsInTeam: r,
            IsRoleDevelopTagMark: l,
            ElementId: e.GetRoleConfig()
                .ElementId,
            IsTrialRoleVisible: !1
        } : (i = e.GetRoleConfig(), {
            Type: 2,
            Data: e,
            ItemConfigId: e.GetRoleId(),
            SkinId: e.GetRoleSkinId(),
            BottomText: MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name),
            IsInTeam: r,
            ElementId: e.GetRoleConfig()
                .ElementId,
            IsTrialRoleVisible: !1,
            IsShowLock: !0,
            IsDisable: !0
        }), this.Apply(a), this.SetSelected(t)
    }
    OnSelected(e) {
        this.SetSelected(!0)
    }
    OnDeselected(e) {
        this.SetSelected(!1, !0)
    }
    GetKey() {
        return this.dFe
    }
}
exports.RoleDevMediumItemGrid = RoleDevMediumItemGrid;
//# sourceMappingURL=RoleDevMediumItemGrid.js.map
