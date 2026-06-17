"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialEnergyBarLuXiSlot = void 0;
const UE = require("ue");
SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarLuXiSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{

    constructor()
    {

        super(...arguments);
        this.X6f = -1;
        this.ForbidFullEffect = !1
    }
    OnStart()
    {

        0 <= this.X6f && (this.OverrideColor = !0), super.OnStart()
    }
    RefreshBarPercent(t = !1)
    {

        if (this.ForbidFullEffect)
        {

            var e = this.PercentMachine.GetCurPercent();
            s = this.GetKeyEnable();
            for (let t = 0; t < this.SlotItemList.length; t++) this.SlotItemList[t].UpdatePercent(e * this.SlotNum - t, !1);
            this.KeyItem?.RefreshKeyEnable(s, t)
        }
        else super.RefreshBarPercent(t)
    }
    SetColorState(e)
    {

        if (this.X6f !== e && (this.X6f = e; this.Config))
        {

            var s = 0 === e ? this.Config.EffectColor : this.Config.OtherEffectColorList[e - 1];
            e = this.Config.PointColorList[e];
            i = UE.Color.FromHex(s);
            let t = i;
            this.Config.PointColor && (t = UE.Color.FromHex(e));
            for (const r of this.SlotItemList) r.SetBarColor(i);
            r.SetPointColor(t)
        }
    }
}
exports.SpecialEnergyBarLuXiSlot = SpecialEnergyBarLuXiSlot;
//# sourceMappingURL=SpecialEnergyBarLuXiSlot.js.map
