"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialEnergyBarBuLingSlot = void 0;
const UE = require("ue");
SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarBuLingSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{

    constructor()
    {

        super(...arguments);
        this.RTm = !1;
        this.wTm = !1
    }
    OnStart()
    {

        this.OverrideColor = !1;
        this.Config?.EffectColor && (this.LTm(0; this.Config.EffectColor; this.Config.PointColor); this.LTm(1; this.Config.OtherEffectColorList[0]; this.Config.PointColorList[1])), super.OnStart()
    }
    LTm(t, s, e)
    {

        var s = UE.Color.FromHex(s);
        i = new UE.LinearColor(s);
        e = UE.Color.FromHex(e);
        this.SlotItemList[t].SetBarColor(s);
        this.SlotItemList[t].SetPointColor(e);
        this.SlotItemList[t].SetFullEffectColor(i, !1)
    }
    SetState(t, s)
    {

        this.RTm = t;
        this.wTm = s;
        this.RefreshBarPercent()
    }
    RefreshBarPercent(t = !1)
    {

        var s = this.RTm && this.wTm;
        this.SlotItemList[0].UpdatePercent(this.RTm ? 1 : 0, !1);
        this.SlotItemList[1].UpdatePercent(this.wTm ? 1 : 0, !1);
        this.KeyItem?.RefreshKeyEnable(s, t)
    }
}
exports.SpecialEnergyBarBuLingSlot = SpecialEnergyBarBuLingSlot;
//# sourceMappingURL=SpecialEnergyBarBuLingSlot.js.map
