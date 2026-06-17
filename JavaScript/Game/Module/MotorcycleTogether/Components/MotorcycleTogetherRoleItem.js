"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTogetherRoleItem = void 0;
const UE = require("ue"),
    SmallItemGrid_1 = require("../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class MotorcycleTogetherRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.dFe = 0, this.sft = void 0, this.OnClickToggleCallBack = void 0, this
            .IsToggleSelectOn = void 0, this.kqe = t => {
                this.OnClickToggleCallBack?.(1 === t, this.dFe, this.GridIndex)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIText],
            [4, UE.UIText],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    async OnBeforeStartAsync() {
        this.sft = new SmallItemGrid_1.SmallItemGrid, await this.sft.CreateThenShowByActorAsync(this.GetItem(3)
            .GetOwner()), this.sft.BindOnCanExecuteChange(() => !1)
    }
    Refresh(t, e, i) {
        this.dFe = t.GetRoleId();
        var s = {
                Data: t,
                SkinId: t.GetRoleSkinId(),
                Type: 2,
                ItemConfigId: this.dFe
            },
            s = (this.sft.Apply(s), this.GetText(1)
                .SetText(t.GetRoleRealName()), t.GetFavorData()
                .GetFavorLevel()),
            t = (this.GetText(4)
                .SetText(s.toString()), this.IsToggleSelectOn?.(this.dFe) ?? !1);
        this.EUt(t)
    }
    EUt(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)
            ?.SetToggleState(t)
    }
    OnSelected(t) {
        this.EUt(!0)
    }
    OnDeselected(t) {
        this.EUt(!1)
    }
    GetToggleRootItem() {
        return this.GetExtendToggle(0)
            ?.RootUIComp
    }
    GetKey(t, e) {
        return this.dFe
    }
}
exports.MotorcycleTogetherRoleItem = MotorcycleTogetherRoleItem;
//# sourceMappingURL=MotorcycleTogetherRoleItem.js.map
