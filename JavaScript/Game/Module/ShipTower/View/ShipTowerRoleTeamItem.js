"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShipTowerRoleTeamItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    MediumItemGrid_1 = require("../../Common/MediumItemGrid/MediumItemGrid"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class ShipTowerRoleTeamItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Vlo = [], this.fGt = void 0, this.OnClickCallback = void 0, this.StageData =
            void 0, this.ya_ = e => {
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
            [4, UE.UIItem],
            [5, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.ya_]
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
    Refresh(o) {
        this.fGt = o;
        let a = !0;
        const d = o.GetRoleIdListWithTrial(!1);
        if (this.Vlo.forEach((e, t) => {
                var i, r, s, t = d[t];
                t ? (i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t), r = ModelManager_1
                    .ModelManager.ShipTowerModel.GetAllTeamRoleData(t), s = ModelManager_1.ModelManager
                    .RoleModel.GetRoleCurrentBranchIndex(t), t = {
                        Type: 2,
                        ItemConfigId: t,
                        SkinId: o.GetRoleDataById(t)
                            ?.RoleSkinId ?? 0,
                        BottomTextId: "Text_LevelShow_Text",
                        BottomTextParameter: [i.GetLevelData()
                            .GetLevel()
                        ],
                        ElementId: i.GetRoleConfig()
                            .ElementId,
                        HalfAreaInfo: r,
                        IsTrialRoleVisible: i.IsTrialRole(),
                        SkillBranchIndex: -1 < s ? s : void 0
                    }, e.Apply(t), r || (a = !1)) : (a = !1, e.Apply({
                    Type: 6
                }))
            }), this.GetText(1)
            .SetText(o.FormationId.toString()), a) {
            const i = this.Vlo.map((e, t) => o.GetRoleIdList[t]);
            a = this.StageData.TeamDataList.some(e => e.GetRoleIdListEdit()
                .every((e, t) => e === i[t]))
        }
        this.GetSprite(5)
            ?.SetUIActive(a)
    }
    OnSelected(e) {
        this.qA_()
            ?.SetToggleStateForce(1), this.OnClickCallback?.(this.fGt)
    }
    OnDeselected(e) {
        this.qA_()
            ?.SetToggleStateForce(0)
    }
}
exports.ShipTowerRoleTeamItem = ShipTowerRoleTeamItem;
//# sourceMappingURL=ShipTowerRoleTeamItem.js.map
