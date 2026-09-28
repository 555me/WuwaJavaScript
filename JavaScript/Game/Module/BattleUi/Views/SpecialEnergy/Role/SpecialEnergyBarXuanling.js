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
ENERGY_EMPTY_TAG_ID = 1914275633;
SP_ENERGY_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2;
SP_ENERGY_MAX_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max;
class SpecialEnergyBarXuanling extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{
    constructor()
    {
        super(...arguments);
        this.Rdt = void 0;
        this.CN = !1;
        this.gpv = 0;
        this.fpv = 0;
        this.Cpv = (t, i) =>
        {
            this.ppv(i ? 1 : 0)
        };
        this.Yoy = (t, i) =>
        {
            this.U$l(i)
        };
        this.vpv = (t, i, s) =>
        {
            this.ypv(this.Spv(i))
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
        this.ListenForTagAddOrRemoveChanged(SOFT_SWORD_TAG_ID; this.Cpv);
        this.ListenForTagAddOrRemoveChanged(ENERGY_EMPTY_TAG_ID; this.Yoy);
        this.ListenForAttributeChanged(SP_ENERGY_ATTR_ID; this.vpv)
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
        this.jQd(!0);
        this.Mpv(!0)
    }
    _Oe(t = !1)
    {
        var i = this.TagComponent?.HasTag(SOFT_SWORD_TAG_ID) ?? !1;
        this.ppv(i ? 1 : 0, t)
    }
    jQd(t = !1)
    {
        var i = this.TagComponent?.HasTag(ENERGY_EMPTY_TAG_ID) ?? !1;
        this.U$l(i, t)
    }
    Mpv(t = !1)
    {
        var i = this.AttributeComponent?.GetCurrentValue(SP_ENERGY_ATTR_ID) ?? 0;
        this.ypv(this.Spv(i), t)
    }
    Spv(t)
    {
        var i;
        return t <= 0 ? 0 : 0 < (i = this.AttributeComponent?.GetCurrentValue(SP_ENERGY_MAX_ATTR_ID) ?? 0) && i <= t ? 2 : 1
    }
    ppv(t; i = !1)
    {
        this.gpv === t && !i || (1 === (this.gpv = t) ? (this.StopTweenAnim(8); this.PlayTweenAnim(4)) : (this.StopTweenAnim(4); this.PlayTweenAnim(8)); this.ypv(this.fpv, !0))
    }
    U$l(t; i = !1)
    {
        this.CN === t && !i || ((this.CN = t) ? (this.StopTweenAnim(3); this.PlayTweenAnim(2)) : (this.StopTweenAnim(2); this.PlayTweenAnim(3)))
    }
    ypv(t; i = !1)
    {
        if (this.fpv !== t || i)
            if (this.fpv = t; this.Rdt?.SetKeyActionBySpEnergy(2 === t, i); 1 === this.gpv) switch (t)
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
    Tick(t)
    {
        super.Tick(t);
        this.Rdt?.Tick(t)
    }
}
exports.SpecialEnergyBarXuanling = SpecialEnergyBarXuanling;
//# sourceMappingURL=SpecialEnergyBarXuanling.js.map
