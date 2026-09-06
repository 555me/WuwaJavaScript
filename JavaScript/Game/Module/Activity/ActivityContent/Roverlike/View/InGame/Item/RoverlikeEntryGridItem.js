"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeEntryGridItemTemplateData = exports.RoverlikeEntryGridItem = void 0;
const Protocol_1 = require("../../../../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
MediumItemGrid_1 = require("../../../../../../Common/MediumItemGrid/MediumItemGrid");
ActivityControllerHolder_1 = require("../../../../../ActivityControllerHolder");
ROVERLIKE_COLLECT_GRID_TEMPLATE_INDEX = 1;
class RoverlikeEntryGridItem extends MediumItemGrid_1.MediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.GridIndex = 0;
        this.CollectData = void 0;
        this.OnClickCb = void 0;
        this.IsGridSelected = void 0;
        this.GetSlotId = void 0;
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
    Refresh(t)
    {
        this.CollectData = t;
        this.Nsy(t) ? (this.cMy(e = {
            Type: 4,
            Data: t,
            IsQualityHidden: !0
        }); this.Apply(e)) : (this.Vsy(e = {
            Type: 4,
            Data: t
        }, t); this.Apply(e));
        var e = this.IsGridSelected?.(t; this.GridIndex) ?? !1;
        this.SetToggleStateInternal(e)
    }
    Clear()
    {
        this.CollectData = void 0
    }
    SetToggleStateInternal(t)
    {
        t = t ? 1 : 0;
        this.GetItemGridExtendToggle().SetToggleState(t, !1)
    }
    Nsy(t)
    {
        return t.ConfigId <= 0
    }
    cMy(t)
    {
        var e;
        i = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig();
        i && (e = this.GetSlotId?.(this.GridIndex) ?? 0) && (t.BottomTextId = i.SlotName.get(e); i = i.SlotEmptyIcon.get(e)) && (i.includes("Atlas") ? t.SpriteIconPath = i : t.IconPath = i)
    }
    Vsy(t, e)
    {
        switch (e.Type)
        {
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainBless:
                var i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(e.ConfigId);
                i && (r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetQualityConfig(i.Quality)) && (t.SpriteIconPath = i.Icon; t.BottomTextId = i.Name; t.QualityIcon = r.ItemGridSprite);
                break;
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainRoleEnhance:
                i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoleEnhanceConfig(e.ConfigId);
                i && (t.SpriteIconPath = i.Icon; t.BottomTextId = i.Name; t.IsQualityHidden = !0);
                break;
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainItem:
                var r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfig(e.ConfigId);
                r && (i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetQualityConfig(r.Quality)) && (t.BottomTextId = r.Name; t.IconPath = r.Icon; t.QualityIcon = i.ItemGridSprite; t.RoundCount = e.ItemRemainingRooms; t.IsDisable = 0 === e.ItemRemainingRooms)
        }
    }
}
exports.RoverlikeEntryGridItem = RoverlikeEntryGridItem;
class RoverlikeEntryGridItemTemplateData
{
    constructor()
    {
        this.Data = void 0;
        this.OnClickCb = void 0;
        this.IsSelected = void 0;
        this.GetSlotId = void 0
    }
    GetTemplateIndex()
    {
        return ROVERLIKE_COLLECT_GRID_TEMPLATE_INDEX
    }
    CreateProxy()
    {
        var t = new RoverlikeEntryGridItem;
        return t.OnClickCb = this.OnClickCb;
        t.IsGridSelected = this.IsSelected;
        t.GetSlotId = this.GetSlotId, t
    }
}
exports.RoverlikeEntryGridItemTemplateData = RoverlikeEntryGridItemTemplateData;
//# sourceMappingURL=RoverlikeEntryGridItem.js.map
