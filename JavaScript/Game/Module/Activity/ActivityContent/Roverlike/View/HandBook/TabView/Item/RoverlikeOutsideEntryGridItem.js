"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeOutsideEntryGridItemTemplateData = exports.RoverlikeOutsideEntryGridItem = void 0;
const Protocol_1 = require("../../../../../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../../../../../Manager/ConfigManager");
MediumItemGrid_1 = require("../../../../../../../Common/MediumItemGrid/MediumItemGrid");
RoverlikeOutsideDefine_1 = require("../RoverlikeOutsideDefine");
class RoverlikeOutsideEntryGridItem extends MediumItemGrid_1.MediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.GridIndex = 0;
        this.CollectData = void 0;
        this.OnClickCb = void 0;
        this.IsGridSelected = void 0;
        this.GetLockState = void 0;
        this.sui = () =>
        {
            this.CollectData && this.OnClickCb?.(this.CollectData; this.GridIndex)
        }
    }
    OnStart()
    {
        this.GetItemGridExtendToggle().bLockStateOnSelect = !0;
        this.BindOnExtendToggleStateChanged(this.sui);
        this.SetUseFixedAsync(!0)
    }
    Refresh(e)
    {
        this.CollectData = e;
        var i = this.GetLockState?.(e; this.GridIndex) ?? !1;
        i = {
            Type: 4,
            Data: e,
            IsLockVisible: i,
            IsDisable: i
        };
        i = (this.qHv(i, e); this.Apply(i); this.IsGridSelected?.(e; this.GridIndex) ?? !1);
        this.SetToggleStateInternal(i)
    }
    Clear()
    {
        this.CollectData = void 0
    }
    SetToggleStateInternal(e)
    {
        e = e ? 1 : 0;
        this.GetItemGridExtendToggle().SetToggleState(e, !1)
    }
    qHv(e, i)
    {
        switch (i.Type)
        {
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainBless:
                var t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(i.ConfigId);
                t && (r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetQualityConfig(t.Quality)) && (e.SpriteIconPath = t.Icon; e.BottomTextId = t.Name; e.QualityIcon = r.ItemGridSprite);
                break;
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainRoleEnhance:
                t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoleEnhanceConfig(i.ConfigId);
                t && (e.SpriteIconPath = t.Icon; e.BottomTextId = t.Name; e.IsQualityHidden = !0);
                break;
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainItem:
                var r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfig(i.ConfigId);
                r && (t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetQualityConfig(r.Quality)) && (e.BottomTextId = r.Name; e.IconPath = r.Icon; e.QualityIcon = t.ItemGridSprite)
        }
    }
}
exports.RoverlikeOutsideEntryGridItem = RoverlikeOutsideEntryGridItem;
class RoverlikeOutsideEntryGridItemTemplateData
{
    constructor()
    {
        this.Data = void 0;
        this.OnClickCb = void 0;
        this.IsSelected = void 0;
        this.GetLockState = void 0
    }
    GetTemplateIndex()
    {
        return RoverlikeOutsideDefine_1.ROVERLIKE_OUTSIDE_TEMPLATE_GRID
    }
    CreateProxy()
    {
        var e = new RoverlikeOutsideEntryGridItem;
        return e.OnClickCb = this.OnClickCb;
        e.IsGridSelected = this.IsSelected;
        e.GetLockState = this.GetLockState, e
    }
}
exports.RoverlikeOutsideEntryGridItemTemplateData = RoverlikeOutsideEntryGridItemTemplateData;
//# sourceMappingURL=RoverlikeOutsideEntryGridItem.js.map
