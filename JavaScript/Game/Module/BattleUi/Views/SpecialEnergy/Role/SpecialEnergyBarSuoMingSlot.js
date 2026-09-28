"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarSuoMingSlot = void 0;
const UE = require("ue");
BattleUiSpecialEnergyBarData_1 = require("../../../BattleUiSpecialEnergyBarData");
SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
SpecialEnergyBarSlotItem_1 = require("../SpecialEnergyBarSlotItem");
class SpecialEnergyBarSuoMingSlotItem extends SpecialEnergyBarSlotItem_1.SpecialEnergyBarSlotItem
{
    constructor()
    {
        super(...arguments);
        this.saS = void 0
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([9, UE.UINiagara])
    }
    SwitchFullEffect(t, e)
    {
        this.saS !== t && (this.saS = t; this.GetUiNiagara(3).SetUIActive(!t && e); this.GetUiNiagara(9).SetUIActive(t))
    }
    UpdateFinalEffectPercent(t)
    {
        this.GetUiNiagara(9).SetNiagaraVarFloat("Dissolve", t)
    }
}
class SpecialEnergyBarSuoMingSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{
    constructor()
    {
        super(...arguments);
        this.aaS = void 0;
        this.ryM = void 0;
        this.haS = []
    }
    async InitSlotItem(t)
    {
        var e = new SpecialEnergyBarSuoMingSlotItem;
        await e.CreateThenShowByActorAsync(t.GetOwner());
        this.SlotItemList.push(e)
    }
    OnStart()
    {
        this.OverrideColor = !0, super.OnStart();
        for (let t = 0; t < this.SlotItemList.length;
            ++t) this._Ty(t; this.Config.EffectColor; this.Config.PointColor)
    }
    _Ty(t, e, i)
    {
        e && 0 < e.length && this.SlotItemList[t].SetBarColor(UE.Color.FromHex(e)), i && 0 < i.length && this.SlotItemList[t].SetPointColor(UE.Color.FromHex(i))
    }
    OnInitData()
    {
        super.OnInitData();
        var t = new BattleUiSpecialEnergyBarData_1.SpecialEnergyBarKeyInfo;
        t = (t.Action = 1; t.ActionType = 4; this.haS.push(t), new BattleUiSpecialEnergyBarData_1.SpecialEnergyBarKeyInfo);
        t.Action = 1;
        t.ActionType = 6;
        this.haS.push(t)
    }
    RefreshBarPercent(t = !1)
    {
        var e = this.PercentMachine.GetCurPercent();
        i = this.GetKeyEnable();
        for (let t = 0; t < this.SlotItemList.length; t++)
        {
            var s = this.SlotItemList[t];
            s.SetFullEffectPercent(e * this.SlotNum - t), s.UpdatePercent(e * this.SlotNum - t, 1 <= e)
        }
        this.KeyItem?.RefreshKeyEnable(i, t)
    }
    GetKeyEnable()
    {
        return !!this.ryM || !this.aaS && 1 <= this.PercentMachine.GetCurPercent()
    }
    SetIsInFinalState(t)
    {
        this.aaS !== t && (this.aaS = t; this.SwitchFullEffect(); this.SwitchKeyConfig(); this.RefreshBarPercent())
    }
    SetIsInPrepareState(t)
    {
        this.ryM !== t && (this.ryM = t; this.SwitchFullEffect(); this.SwitchKeyConfig(); this.RefreshBarPercent())
    }
    SwitchFullEffect()
    {
        var t = this.PercentMachine.GetCurPercent();
        for (const e of this.SlotItemList) e.SwitchFullEffect(!0 === this.ryM || !0 === this.aaS, 1 <= t)
    }
    SwitchKeyConfig()
    {
        !0 === this.ryM || !0 === this.aaS ? (this.KeyItem?.SetKeyType(2); this.KeyItem?.SwitchToKeyInfoList(this.haS)) : this.KeyItem?.SwitchToDefault()
    }
    UpdateFinalStateRemainingPercent(t)
    {
        for (const e of this.SlotItemList) e.UpdateFinalEffectPercent(t)
    }
}
exports.SpecialEnergyBarSuoMingSlot = SpecialEnergyBarSuoMingSlot;
//# sourceMappingURL=SpecialEnergyBarSuoMingSlot.js.map
