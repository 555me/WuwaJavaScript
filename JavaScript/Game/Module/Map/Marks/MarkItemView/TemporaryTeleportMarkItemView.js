"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TemporaryTeleportMarkItemView = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
TemporaryTeleportMarkItemChildIconHandle_1 = require("./Handles/TemporaryTeleportMarkItemChildIconHandle");
ServerMarkItemView_1 = require("./ServerMarkItemView");
class TemporaryTeleportMarkItemView extends ServerMarkItemView_1.ServerMarkItemView
{

    constructor(e)
    {

        super(e);
        this.Zbn = e =>
        {

            this.Holder?.UpdateMultiMapFloorSelectedState()
        }
    }
    RegisterEvents()
    {

        2 === this.Holder?.MapType && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapSubMapChangedFromUpdate; this.Zbn)
    }
    UnRegisterEvents()
    {

        2 === this.Holder?.MapType && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldMapSubMapChangedFromUpdate; this.Zbn)
    }
    OnViewRefresh()
    {

        this.OnIconPathChanged(this.Holder.IconPath);
        this.iYa()
    }
    OnSelectedStateChange(e)
    {

        this.Holder.IsServerDisable && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Map_TeleportMark_Disable_Tips")
    }
    OnSafeUpdate(e, t, r)
    {

        this.Holder && this.iYa()
    }
    iYa()
    {

        var e = this.Holder;
        this.GetSprite(2)?.SetUIActive(e.IsServerDisable)
    }
    CreateChildIconHandle(e)
    {

        return new TemporaryTeleportMarkItemChildIconHandle_1.TemporaryTeleportMarkItemChildIconHandle(e)
    }
    UpdateIcon()
    {

        this.MarkItemChildIconHandle.Update();
        this.MarkItemChildIconHandle.ApplyModified()
    }
}
exports.TemporaryTeleportMarkItemView = TemporaryTeleportMarkItemView;
//# sourceMappingURL=TemporaryTeleportMarkItemView.js.map
