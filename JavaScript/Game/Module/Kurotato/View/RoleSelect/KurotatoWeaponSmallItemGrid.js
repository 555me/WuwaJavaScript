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
        this.ETt = 0;
        this.Erf = void 0
    }
    OnRefresh(t, e, i)
    {
        if (0 === t)
        {
            const a = {
                Type: 4,
                Data: t,
                IsQualityHidden: !0
            };
            this.SetUseFixedAsync(!0), void this.Apply(a)
        }
        else
        {
            this.ETt = t;
            var o = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponConfigByWeaponId(this.ETt);
            if (o)
                if (ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(o.Quality))
                {
                    const a = {
                        Type: 7,
                        Id: this.ETt,
                        Data: t,
                        QualityId: o.Quality,
                        CardType: 0
                    };
                    this.SetUseFixedAsync(!0);
                    this.Apply(a)
                }
        }
    }
    SetToggleClickCallback(t)
    {
        this.Erf = t
    }
    OnExtendToggleStateChanged(t)
    {
        this.SetSelected(!1), 0 !== this.ETt && 1 === t && this.Erf?.(this.ETt)
    }
}
exports.KurotatoWeaponSmallItemGrid = KurotatoWeaponSmallItemGrid;
//# sourceMappingURL=KurotatoWeaponSmallItemGrid.js.map
