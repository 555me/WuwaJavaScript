"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeRoleMediumGridItem = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager"),
    MediumItemGrid_1 = require("../../Common/MediumItemGrid/MediumItemGrid"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class FlagChallengeRoleMediumGridItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.UB_ = void 0, this.b5t = void 0, this.nJf = void 0, this
            .IhC = (e, t, i) => this.nJf?.(e.GetDataId(), i) ?? !0, this.RFe = e => {
                this.b5t?.(this.Pe.GetDataId(), e.State)
            }
    }
    SetCanSelectRole(e) {
        this.nJf = e
    }
    SetOnSelectRole(e) {
        this.b5t = e
    }
    async OnBeforeStartAsync() {
        this.UB_ = new MediumItemGrid_1.MediumItemGrid, this.UB_.BindOnExtendToggleStateChanged(this.RFe), this
            .UB_.BindOnCanExecuteChange(this.IhC), await this.UB_.CreateByActorAsync(this.GetRootItem()
                .GetOwner())
    }
    Refresh(e, t, i) {
        this.Pe = e, this.Og(e)
    }
    Og(e) {
        var t = e.GetDataId(),
            i = e.GetRoleConfig(),
            r = e.GetRoleSkinId(),
            s = ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(t),
            r = {
                Type: 2,
                ItemConfigId: t,
                SkinId: r,
                Index: 0 < s ? s : 0,
                ElementId: i.ElementId,
                Data: e,
                IsTrialRoleVisible: e.IsTrialRole(),
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [e.GetLevelData()
                    .GetLevel()
                ]
            },
            s = (this.UB_.Apply(r), ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(t));
        this.UB_.SetSelected(s, !0)
    }
}
exports.FlagChallengeRoleMediumGridItem = FlagChallengeRoleMediumGridItem;
//# sourceMappingURL=FlagChallengeRoleMediumGridItem.js.map
