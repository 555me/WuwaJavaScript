"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoPropSmallItemGrid = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class KurotatoPropSmallItemGrid extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid
{
    constructor()
    {
        super(...arguments);
        this.ETt = 0;
        this.Erf = void 0;
        this.IsReceived = () => !1
    }
    OnRefresh(e, t, o)
    {
        this.ETt = e;
        var i = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(e);
        r = ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(i.Quality);
        e = {
            Type: 4,
            Data: e,
            IconPath: i.Icon,
            QualityId: r?.SmallItemGridQualityId,
            IsReceivedVisible: this.IsReceived()
        };
        this.SetUseFixedAsync(!0);
        this.Apply(e)
    }
    SetToggleClickCallback(e)
    {
        this.Erf = e
    }
    OnExtendToggleStateChanged(e)
    {
        1 === e && this.Erf?.(this.ETt);
        this.SetSelected(!1)
    }
}
exports.KurotatoPropSmallItemGrid = KurotatoPropSmallItemGrid;
//# sourceMappingURL=KurotatoPropSmallItemGrid.js.map
