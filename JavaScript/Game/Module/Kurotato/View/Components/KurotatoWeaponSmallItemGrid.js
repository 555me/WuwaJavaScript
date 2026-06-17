"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoWeaponSmallItemGrid = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class KurotatoWeaponSmallItemGrid extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0;
        this.GridIndex = 0;
        this.q6e = void 0;
        this.OnExtendToggleStateChanged = t =>
        {

            this.q6e && this.q6e(this.Data, t; this.GridIndex)
        }
    }
    OnRefresh(t, e, a)
    {

        this.Data = t;
        this.GridIndex = a;
        this.Refresh(t)
    }
    Refresh(t)
    {

        0 === (this.Data = t).Type ? this.NdC(t) : this.sbi(t)
    }
    NdC(t)
    {

        var e = t.Id;
        a = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponConfigByWeaponId(e);
        a && ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(a.Quality) && (e = {

            Type: 7,
            Id: e,
            Data: t,
            QualityId: a.Quality,
            BottomTextId: a.Name,
            CardType: 0
        }; this.Apply(e))
    }
    sbi(t)
    {

        var e = t.Id;
        a = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(e);
        a && ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(a.Quality) && (e = {

            Type: 7,
            Id: e,
            Data: t,
            QualityId: a.Quality,
            BottomTextId: a.Name,
            CardType: 1
        }; this.Apply(e))
    }
    BindCallback(t)
    {

        this.q6e = t
    }
}
exports.KurotatoWeaponSmallItemGrid = KurotatoWeaponSmallItemGrid;
//# sourceMappingURL=KurotatoWeaponSmallItemGrid.js.map
