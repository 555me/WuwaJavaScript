"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialEnergyBarJiaBeiLiNaSlot = void 0;
const CharacterAttributeTypes_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
SpecialEnergyBarPercentMachine_1 = require("../SpecialEnergyBarPercentMachine");
SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarJiaBeiLiNaSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{

    constructor()
    {

        super(...arguments);
        this.RedPercentMachine = new SpecialEnergyBarPercentMachine_1.SpecialEnergyBarPercentMachine;
        this.ddm = !1;
        this.PercentCallback = void 0;
        this.mdm = (t, e, i) =>
        {

            this.RedPercentMachine.SetTargetPercent(this.GetRedTargetAttributePercent());
            this.RefreshRedBarPercent()
        };
        this.fdm = (t, e, i) =>
        {

            this.RedPercentMachine.SetTargetPercent(this.GetRedTargetAttributePercent());
            this.RefreshRedBarPercent()
        }
    }
    OnInitData()
    {

        super.OnInitData();
        this.RedPercentMachine.Init(this.GetRedTargetAttributePercent())
    }
    GetRedTargetAttributePercent()
    {

        var t = this.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2);
        e = this.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max);
        let i = 0 < e ? t / e : 0;
        return i
    }
    OnStart()
    {

        this.OverrideColor = !0, super.OnStart();
        this.SlotItemList[0].SetEffectBasePercent(.27);
        this.SlotItemList[0].SetFullEffectPercent(1);
        this.SlotItemList[1].SetEffectBasePercent(.7);
        this.SlotItemList[1].SetFullEffectPercent(1);
        this.RefreshRedBarPercent(!0)
    }
    AddEvents()
    {

        super.AddEvents();
        this.ListenForAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2; this.mdm);
        this.ListenForAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max; this.fdm)
    }
    RefreshRedBarPercent(t = 0)
    {

        var e = this.RedPercentMachine.GetCurPercent();
        i = this.GetKeyEnable();
        this.SlotItemList[0].UpdatePercent(e, i);
        this.PercentCallback?.(0, e)
    }
    RefreshBarPercent(t = !1)
    {

        var e = this.PercentMachine.GetCurPercent();
        i = this.GetKeyEnable();
        this.SlotItemList[1].UpdatePercent(e, i);
        this.PercentCallback?.(1, e);
        this.KeyItem?.RefreshKeyEnable(i, t), t ? this.ddm = i : this.ddm !== i && (this.ddm = i; this.RefreshRedBarPercent())
    }
    GetKeyEnable()
    {

        return !(this.PercentMachine.GetCurPercent() < this.Config.DisableKeyOnPercent || 0 !== this.Config.KeyEnableTagId && !this.HasKeyEnableTag)
    }
    Tick(t)
    {

        super.Tick(t);
        this.RedPercentMachine.Update(t) && this.RefreshRedBarPercent()
    }
}
exports.SpecialEnergyBarJiaBeiLiNaSlot = SpecialEnergyBarJiaBeiLiNaSlot;
//# sourceMappingURL=SpecialEnergyBarJiaBeiLiNaSlot.js.map
