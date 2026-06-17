"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomInteractGridMediumItemGrid = void 0;
const MediumItemGrid_1 = require("../../../Common/MediumItemGrid/MediumItemGrid");
PhantomInteractModel_1 = require("../PhantomInteractModel");
class PhantomInteractGridMediumItemGrid extends MediumItemGrid_1.MediumItemGrid
{

    constructor()
    {

        super(...arguments);
        this.Nji = void 0;
        this.NOe = -1;
        this.$8i = void 0;
        this.zDf = !1;
        this.RFe = t =>
        {

            1 !== t.State ? this.GetItemGridExtendToggle().SetToggleState(1, !1) : this.Nji?.(this.$8i; this.NOe)
        }
    }
    Refresh(t, e, i)
    {

        this.NOe = i;
        let s = 0;
        (this.$8i = t).IsSpecial && (s = t.IsInArea ? 1 : 2);
        this.zDf = PhantomInteractModel_1.PhantomInteractModel.CheckPhantomInteractUnlockRedDot(t.MonsterId) && t.InSlotIndex < 0;
        i = {

            Type: 3,
            Data: t,
            MonsterId: t.MonsterInfoId,
            BottomTextId: t.Name,
            Level: t.Cost,
            IsLevelTextUseChangeColor: !0,
            SpecialSkill: s,
            IsDisable: !t.IsUnlocked,
            SortNum: t.InSlotIndex + 1,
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
    SetOnClickCallBack(t)
    {

        this.Nji = t
    }
}
exports.PhantomInteractGridMediumItemGrid = PhantomInteractGridMediumItemGrid;
//# sourceMappingURL=PhantomInteractGridMediumItemGrid.js.map
