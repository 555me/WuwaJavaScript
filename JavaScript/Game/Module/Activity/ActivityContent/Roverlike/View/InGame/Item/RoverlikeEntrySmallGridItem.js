"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeEntrySmallGridItem = void 0;
const Protocol_1 = require("../../../../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
LoopScrollSmallItemGrid_1 = require("../../../../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class RoverlikeEntrySmallGridItem extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid
{
    constructor()
    {
        super(...arguments);
        this.Bco = void 0
    }
    BindOnItemClick(e)
    {
        this.Bco = e
    }
    OnStart()
    {}
    OnRefresh(e, r, t)
    {
        var o = {
            Type: 4,
            Data: e
        };
        this.qHv(o, e);
        this.Apply(o)
    }
    OnExtendToggleStateChanged(e)
    {
        var r = this.Data;
        r && this.Bco?.(r; this.GridIndex)
    }
    OnSelected(e)
    {
        this.SetSelected(!0, !0)
    }
    OnDeselected(e)
    {
        this.SetSelected(!1, !0)
    }
    qHv(e, r)
    {
        switch (r.Type)
        {
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainItem:
                var t;
                o = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfig(r.ConfigId);
                o && (t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetQualityConfig(o.Quality)) && (e.IconPath = o.Icon; e.QualityIcon = t.ItemGridSprite);
                break;
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainRoleEnhance:
                o = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoleEnhanceConfig(r.ConfigId);
                o && (e.SpriteIconPath = o.Icon; e.IsQualityHidden = !0)
        }
    }
}
exports.RoverlikeEntrySmallGridItem = RoverlikeEntrySmallGridItem;
//# sourceMappingURL=RoverlikeEntrySmallGridItem.js.map
