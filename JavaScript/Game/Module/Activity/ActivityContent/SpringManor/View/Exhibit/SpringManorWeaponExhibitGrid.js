"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpringManorWeaponExhibitGrid = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
LoopScrollMediumItemGrid_1 = require("../../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class SpringManorWeaponExhibitGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{

    constructor()
    {

        super(...arguments);
        this.Emg = void 0;
        this.$8i = void 0
    }
    BindOnWeaponSelected(e)
    {

        this.Emg = e
    }
    OnSelected()
    {

        this.SetSelected(!0, !1)
    }
    OnDeselected()
    {

        this.SetSelected(!1, !1)
    }
    OnRefresh(e, i, t)
    {

        this.$8i = e;
        var o = ConfigManager_1.ConfigManager.WeaponConfig?.GetWeaponConfigByItemId(e.ConfigId).WeaponName;
        e = {

            Type: 4,
            ItemConfigId: e.ConfigId,
            IsCheckTick: e.IsSelected,
            BottomTextId: o
        };
        this.Apply(e);
        this.SetSelected(i, !1)
    }
    OnExtendToggleStateChanged(e)
    {

        this.Emg && this.$8i && this.Emg(this.$8i.ConfigId; this.GridIndex)
    }
}
exports.SpringManorWeaponExhibitGrid = SpringManorWeaponExhibitGrid;
//# sourceMappingURL=SpringManorWeaponExhibitGrid.js.map
