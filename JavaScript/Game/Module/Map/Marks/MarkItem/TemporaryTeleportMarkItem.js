"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TemporaryTeleportMarkItem = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
TemporaryTeleportMarkItemView_1 = require("../MarkItemView/TemporaryTeleportMarkItemView");
ServerMarkItem_1 = require("./ServerMarkItem");
class TemporaryTeleportMarkItem extends ServerMarkItem_1.ServerMarkItem
{

    constructor(e, t, r, i)
    {

        super(e, t, r, i);
        this.NDi = !1
    }
    get TeleportId()
    {

        return this.ServerMarkInfo?.TeleportId ?? 0
    }
    get MarkType()
    {

        return 15
    }
    get IsNewCustomMarkItem()
    {

        return this.NDi
    }
    OnUpdate(e)
    {

        super.OnUpdate(e);
        1 === this.MapType && this.UpdateMultiMapFloorSelectedState()
    }
    _il()
    {

        var e;
        this.InnerView && !this.IsDestroy && (e = this.InnerView) && e.UpdateIcon()
    }
    UpdateMultiMapFloorSelectedState()
    {

        var e = this.IsSelectThisFloor;
        this.IsSelectThisFloor = this.GetIsSelectThisFloor(), e !== this.IsSelectThisFloor && this._il()
    }
    ShowSecondaryUiMultiMapIcon()
    {

        return this.IsMultiMap()
    }
    GetMultiMapId()
    {

        return this.TrackAreaId ? this.GetMultiMapIdSub() : 0
    }
    get TrackAreaId()
    {

        return this.ServerMarkInfo?.AreaId ?? 0
    }
    OnInitialize()
    {

        super.OnInitialize();
        var e = this.ServerMarkInfo;
        this.SetTrackData(e.TrackTarget);
        this.SetConfigId(this.ConfigId);
        this.UpdateVisibleRelativeState();
        this.UpdateMultiMapFloorSelectedState()
    }
    GetMarkItemViewType()
    {

        return 25
    }
    CreateView()
    {

        return new TemporaryTeleportMarkItemView_1.TemporaryTeleportMarkItemView(this)
    }
    SetConfigId(e)
    {

        this.ServerMarkInfo.MarkConfigId = e;
        this.OnSetConfigId(e)
    }
    OnSetConfigId(e)
    {

        e = ConfigManager_1.ConfigManager.MapConfig.GetTemporaryTeleportMarkConfigById(e);
        this.OnAfterSetConfigId(e)
    }
    SetIsNew(e)
    {

        this.NDi = e
    }
    GetTitleText()
    {

        var e = ConfigManager_1.ConfigManager.MapConfig.GetTemporaryTeleportMarkConfigById(this.ConfigId);
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.MarkTitle)
    }
    GetDescText()
    {

        var e = ConfigManager_1.ConfigManager.MapConfig.GetTemporaryTeleportMarkConfigById(this.ConfigId);
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.MarkDesc)
    }
}
exports.TemporaryTeleportMarkItem = TemporaryTeleportMarkItem;
//# sourceMappingURL=TemporaryTeleportMarkItem.js.map
