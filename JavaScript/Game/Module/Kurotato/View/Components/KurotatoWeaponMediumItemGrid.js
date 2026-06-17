"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoWeaponMediumItemGrid = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class KurotatoWeaponMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0;
        this.GridIndex = 0;
        this.q6e = void 0;
        this.OnExtendToggleStateChanged = e =>
        {

            this.q6e && this.q6e(e)
        }
    }
    OnRefresh(e, t, i)
    {

        this.Data = e;
        this.Refresh(e)
    }
    Refresh(e)
    {

        0 === (this.Data = e).Type ? this.NdC(e) : this.sbi(e)
    }
    NdC(e)
    {

        var t = e.Id;
        i = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponConfigByWeaponId(t);
        i && ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(i.Quality) && (t = {

            Type: 7,
            Id: t,
            Data: e,
            QualityId: i.Quality,
            BottomTextId: i.Name,
            CardType: 0
        }; this.Apply(t))
    }
    sbi(e)
    {

        var t = e.Id;
        i = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(t);
        i && ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(i.Quality) && (t = {

            Type: 7,
            Id: t,
            Data: e,
            QualityId: i.Quality,
            BottomText: e.Count.toString(),
            CardType: 1
        }; this.Apply(t))
    }
    BindCallback(e)
    {

        this.q6e = e
    }
}
exports.KurotatoWeaponMediumItemGrid = KurotatoWeaponMediumItemGrid;
//# sourceMappingURL=KurotatoWeaponMediumItemGrid.js.map
