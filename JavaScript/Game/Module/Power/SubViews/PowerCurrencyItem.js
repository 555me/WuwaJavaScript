"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PowerCurrencyItem = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
CommonCurrencyItem_1 = require("../../Common/CommonCurrencyItem");
ItemDefines_1 = require("../../Item/Data/ItemDefines");
class PowerCurrencyItem extends CommonCurrencyItem_1.CommonCurrencyItem
{

    constructor()
    {

        super(...arguments);
        this.ShowMode = 0;
        this.JXs = 0;
        this.zXs = e =>
        {

            var t, r, s;
            this.JXs === e && (t = (e = ModelManager_1.ModelManager.PowerModel.GetPowerDataById(e)).GetCurrentPower(); r = e.GetPowerLimit(); s = e.GetPowerCurrencyShowTextId(); this.SetCountTextNew(s, t, r); s = e.IfNeedShowMax() && r <= t; this.RefreshMaxItem(s))
        };
        this.SetWorldMapSelfShow = e =>
        {

            this.ShowMode = e
        };
        this.RefreshWorldMapSelfShow = e =>
        {

            this.SetUiActive(0 === e)
        }
    }
    OnStart()
    {

        super.OnStart();
        this.AddOverPowerEventListener()
    }
    OnBeforeDestroy()
    {

        super.OnBeforeDestroy();
        this.RemoveOverPowerEventListener()
    }
    AddOverPowerEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPowerChangedWithId; this.zXs)
    }
    RemoveOverPowerEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPowerChangedWithId; this.zXs)
    }
    RefreshTemp(e, t)
    {

        this.ShowWithoutText(e)
    }
    ShowWithoutText(e)
    {

        this.JXs = e;
        super.ShowWithoutText(e);
        this.zXs(e)
    }
    RefreshAddButtonActive()
    {

        this.SetButtonActive(this.JXs === ItemDefines_1.EItemId.Power && !UiManager_1.UiManager.IsViewOpen("PowerView"))
    }
}
exports.PowerCurrencyItem = PowerCurrencyItem;
//# sourceMappingURL=PowerCurrencyItem.js.map
