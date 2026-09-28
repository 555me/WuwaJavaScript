"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomInteractGridMediumItemGrid = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
MediumItemGrid_1 = require("../../../Common/MediumItemGrid/MediumItemGrid");
class PhantomInteractGridMediumItemGrid extends MediumItemGrid_1.MediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.Nji = void 0;
        this.NOe = -1;
        this.$8i = void 0;
        this.zDf = !1;
        this.RFe = e =>
        {
            1 !== e.State ? this.GetItemGridExtendToggle().SetToggleState(1, !1) : this.Nji?.(this.$8i; this.NOe)
        }
    }
    Refresh(e, t, i)
    {
        this.NOe = i;
        let s = 0;
        (this.$8i = e).IsSpecial && (s = e.IsInArea ? 1 : 2);
        this.zDf = ModelManager_1.ModelManager.PhantomInteractModel.CheckPhantomInteractUnlockRedDot(e.MonsterId) && e.InSlotIndex < 0;
        i = {
            Type: 3,
            Data: e,
            MonsterId: e.MonsterInfoId,
            BottomTextId: e.Name,
            Level: e.Cost,
            IsLevelTextUseChangeColor: !0,
            SpecialSkill: s,
            IsDisable: !e.IsUnlocked,
            SortNum: e.InSlotIndex + 1,
            IsRedDotVisible: this.zDf,
            QualityId: 1
        };
        this.SetUseFixedAsync(!0);
        this.Apply(i)
    }
    OnStart()
    {
        this.BindOnExtendToggleStateChanged(this.RFe)
    }
    SetOnClickCallBack(e)
    {
        this.Nji = e
    }
}
exports.PhantomInteractGridMediumItemGrid = PhantomInteractGridMediumItemGrid;
//# sourceMappingURL=PhantomInteractGridMediumItemGrid.js.map
