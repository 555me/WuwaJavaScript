"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HeadIconEnergyBarSuisui = void 0;
const UE = require("ue");
HeadIconEnergyBarBase_1 = require("./HeadIconEnergyBarBase");
FEIXIAN_COUNT_TAG_ID = 1518385775;
FEIXIAN_STATE_TAG_ID = -1525233008;
class HeadIconEnergyBarSuisui extends HeadIconEnergyBarBase_1.HeadIconEnergyBarBase
{
    constructor()
    {
        super(...arguments);
        this.EEv = 0;
        this._ii = 0;
        this.IEv = (t, e) =>
        {
            this.Owt(e ? 1 : 0)
        };
        this.TEv = (t, e, s, i) =>
        {
            t !== i && 0 !== this._ii && this.REv(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem]]
    }
    AddEvents()
    {
        super.AddEvents();
        this.ListenForTagCountChanged(FEIXIAN_COUNT_TAG_ID; this.TEv);
        this.ListenForTagAddOrRemoveChanged(FEIXIAN_STATE_TAG_ID; this.IEv)
    }
    RemoveEvents()
    {
        super.RemoveEvents();
        this.RemoveListenTagCountChanged(FEIXIAN_COUNT_TAG_ID);
        this.RemoveListenTagAddOrRemove(FEIXIAN_STATE_TAG_ID)
    }
    OnBeforeShow()
    {
        super.OnBeforeShow();
        this.Owt(this.Ivn(), !0)
    }
    Ivn()
    {
        return this.TagComponent?.HasTag(FEIXIAN_STATE_TAG_ID) ?? !1 ? 1 : 0
    }
    Owt(t; e = !1)
    {
        this._ii === t && !e || (this._ii = t; this.GetItem(3)?.SetUIActive(1 === this._ii), 1 !== this._ii) || this.REv(this.LEv(), !0)
    }
    LEv()
    {
        return this.TagComponent?.GetTagCount(FEIXIAN_COUNT_TAG_ID) ?? 0
    }
    REv(t; e = !1)
    {
        this.EEv === t && !e || (this.EEv = t; this.GetItem(0)?.SetUIActive(1 <= t); this.GetItem(1)?.SetUIActive(2 <= t); this.GetItem(2)?.SetUIActive(3 <= t))
    }
}
exports.HeadIconEnergyBarSuisui = HeadIconEnergyBarSuisui;
//# sourceMappingURL=HeadIconEnergyBarSuisui.js.map
