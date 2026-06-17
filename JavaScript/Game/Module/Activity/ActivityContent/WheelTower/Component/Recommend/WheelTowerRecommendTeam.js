"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRecommendTeam = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    RoleDefine_1 = require("../../../../../RoleUi/RoleDefine"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    WheelTowerBuffGridItem_1 = require("../Record/WheelTowerBuffGridItem"),
    WheelTowerRecommendRoleGridItem_1 = require("./WheelTowerRecommendRoleGridItem");
class WheelTowerRecommendTeam extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.tFe = void 0, this.fDo = void 0, this.OnApplyBtnClick =
        e => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIInteractionGroup]
        ], this.BtnBindInfo = [
            [5, () => {
                this.OnApplyBtnClick(this.Pe)
            }]
        ]
    }
    async OnBeforeStartAsync() {
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), () =>
                new WheelTowerRecommendRoleGridItem_1.WheelTowerRecommendRoleGridItem), this.fDo =
            new WheelTowerBuffGridItem_1.WheelTowerBuffGridItem, await this.fDo.CreateThenShowByActorAsync(this
                .GetItem(4)
                .GetOwner())
    }
    Refresh(t, e, r) {
        this.Pe = t, this.GetText(0)
            ?.SetText("" + (r + 1)), this.tFe?.RefreshByData(t.C5n.map((e, r) => new RoleDefine_1
                .RoleDataWithBranch(e, t.sjC[r] ?? 0))), this.fDo?.Refresh(t.$As[0], !1, 0), this.GetText(1)
            ?.SetText(MathUtils_1.MathUtils.GetFloatPointFloor(t.JnC / 100, 2) + "%");
        let i = !0;
        for (const o of t.C5n)
            if (!ModelManager_1.ModelManager.RoleModel.IsHasRole(o)) {
                i = !1;
                break
            } this.GetInteractionGroup(6)
            ?.SetInteractable(i)
    }
}
exports.WheelTowerRecommendTeam = WheelTowerRecommendTeam;
//# sourceMappingURL=WheelTowerRecommendTeam.js.map
