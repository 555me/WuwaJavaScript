"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarXuanlingSlot = void 0;
const SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
KEY_ACTION_SP_ENERGY_NOT_FULL = 0;
KEY_ACTION_SP_ENERGY_FULL = 1;
TOTAL_EFFECT_POINT_NUM = 41;
class SpecialEnergyBarXuanlingSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{
    constructor()
    {
        super(...arguments);
        this.Vdv = !1
    }
    OnStart()
    {
        this.OverrideColor = !0;
        this.SetUseEffectMode(1), super.OnStart()
    }
    RefreshBarPercent(e = !1)
    {
        var r = this.PercentMachine.GetCurPercent();
        for (let t = 0; t < this.SlotItemList.length; t++)
        {
            var s = this.SlotItemList[t];
            i = Math.max(0, Math.min(1, r));
            i = this.JAv(i);
            s.UpdatePercentWithFullEffect(i, i, e)
        }
        this.KeyItem?.RefreshKeyEnable(this.GetKeyEnable(), e)
    }
    JAv(t)
    {
        t = Math.max(0, Math.min(1, t));
        return Math.ceil(t * TOTAL_EFFECT_POINT_NUM) / TOTAL_EFFECT_POINT_NUM
    }
    GetKeyEnable()
    {
        return (this.Vdv || !((this.AttributeComponent?.GetCurrentValue(this.AttributeId) ?? 0) <= 0)) && super.GetKeyEnable()
    }
    SetKeyActionBySpEnergy(t; e = !1)
    {
        if (this.Vdv !== t || e)
        {
            const r = (this.Vdv = t) ? KEY_ACTION_SP_ENERGY_FULL : KEY_ACTION_SP_ENERGY_NOT_FULL;
            t = this.Config.KeyInfoList.map(t => (
            {
                Action: r,
                ActionType: t.ActionType
            }));
            this.KeyItem?.SwitchToKeyInfoList(t);
            this.KeyItem?.RefreshKeyEnable(this.GetKeyEnable(), e)
        }
    }
}
exports.SpecialEnergyBarXuanlingSlot = SpecialEnergyBarXuanlingSlot;
//# sourceMappingURL=SpecialEnergyBarXuanlingSlot.js.map
