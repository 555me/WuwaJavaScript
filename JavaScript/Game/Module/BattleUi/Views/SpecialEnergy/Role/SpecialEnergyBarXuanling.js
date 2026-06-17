"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarXuanling = void 0;
const UE = require("ue");
CharacterAttributeTypes_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarXuanlingSlot_1 = require("./SpecialEnergyBarXuanlingSlot");
SOFT_SWORD_TAG_ID = 43033631;
SP_ENERGY_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2;
SP_ENERGY_MAX_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max;
class SpecialEnergyBarXuanling extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{
    constructor()
    {
        super(...arguments);
        this.Rdt = void 0;
        this.CN = !1;
        this.Dav = 0;
        this.xav = 0;
        this.Bav = (t, i) =>
        {
            this.kav(i ? 1 : 0)
        };
        this.Gav = (t, i, s) =>
        {
            this.qav(this.Oav(i))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var t = [];
        t.push(this.YiC()), await Promise.all(t)
    }
    async YiC()
    {
        this.Rdt = new SpecialEnergyBarXuanlingSlot_1.SpecialEnergyBarXuanlingSlot;
        this.Rdt.ForceHideBottomLine = !1;
        this.Rdt.InitData(this.RoleData; this.Config, !0), await this.Rdt.InitByActorAsync(this.GetItem(0).GetOwner())
    }
    AddEvents()
    {
        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(SOFT_SWORD_TAG_ID; this.Bav);
        this.ListenForAttributeChanged(SP_ENERGY_ATTR_ID; this.Gav)
    }
    OnStart()
    {
        this.InitTweenAnim(2);
        this.InitTweenAnim(3);
        this.InitTweenAnim(4);
        this.InitTweenAnim(5);
        this.InitTweenAnim(6);
        this.InitTweenAnim(7);
        this.InitTweenAnim(8);
        this.InitTweenAnim(9);
        this.InitTweenAnim(10);
        this.InitTweenAnim(11);
        this._Oe(!0);
        this.Fav(!0);
        this.jQd(!0)
    }
    _Oe(t = !1)
    {
        var i = this.TagComponent?.HasTag(SOFT_SWORD_TAG_ID) ?? !1;
        this.kav(i ? 1 : 0, t)
    }
    Fav(t = !1)
    {
        var i = this.AttributeComponent?.GetCurrentValue(SP_ENERGY_ATTR_ID) ?? 0;
        this.qav(this.Oav(i), t)
    }
    Oav(t)
    {
        var i;
        return t <= 0 ? 0 : 0 < (i = this.AttributeComponent?.GetCurrentValue(SP_ENERGY_MAX_ATTR_ID) ?? 0) && i <= t ? 2 : 1
    }
    kav(t; i = !1)
    {
        this.Dav === t && !i || (1 === (this.Dav = t) ? (this.StopTweenAnim(8); this.PlayTweenAnim(4)) : (this.StopTweenAnim(4); this.PlayTweenAnim(8)); this.qav(this.xav, !0))
    }
    qav(t; i = !1)
    {
        if (this.xav !== t || i)
            if (this.xav = t; this.Rdt?.SetKeyActionBySpEnergy(2 === t, i); 1 === this.Dav) switch (t)
            {
                case 0:
                    this.StopTweenAnim(6);
                    this.StopTweenAnim(7);
                    this.PlayTweenAnim(5);
                    break;
                case 1:
                    this.StopTweenAnim(5);
                    this.StopTweenAnim(7);
                    this.PlayTweenAnim(6);
                    break;
                case 2:
                    this.StopTweenAnim(5);
                    this.StopTweenAnim(6);
                    this.PlayTweenAnim(7)
            }
        else switch (t)
        {
            case 0:
                this.StopTweenAnim(10);
                this.StopTweenAnim(11);
                this.PlayTweenAnim(9);
                break;
            case 1:
                this.StopTweenAnim(9);
                this.StopTweenAnim(11);
                this.PlayTweenAnim(10);
                break;
            case 2:
                this.StopTweenAnim(9);
                this.StopTweenAnim(10);
                this.PlayTweenAnim(11)
        }
    }
    OnBarPercentChanged()
    {
        this.jQd()
    }
    jQd(t = !1)
    {
        var i = this.PercentMachine.GetCurPercent() <= 0;
        this.CN === i && !t || ((this.CN = i) ? (this.StopTweenAnim(3); this.PlayTweenAnim(2)) : (this.StopTweenAnim(2); this.PlayTweenAnim(3)))
    }
    Tick(t)
    {
        super.Tick(t);
        this.Rdt?.Tick(t)
    }
}
exports.SpecialEnergyBarXuanling = SpecialEnergyBarXuanling;
//# sourceMappingURL=SpecialEnergyBarXuanling.js.map
