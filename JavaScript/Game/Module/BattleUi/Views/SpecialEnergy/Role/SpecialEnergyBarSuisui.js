"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarSuisui = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CharacterAttributeTypes_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
SpecialEnergyBarSuisuiEnhancedStateSlot_1 = require("./SpecialEnergyBarSuisuiEnhancedStateSlot");
ENHANCED_STATE_CONFIG_ID = 111002;
ENHANCED_STATE_TAG_ID = 1032880671;
ULT_STATE_TAG_ID = 1993653481;
ENHANCED_ENERGY_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2;
ENHANCED_ENERGY_MAX_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max;
class SpecialEnergyBarSuisui extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{
    constructor()
    {
        super(...arguments);
        this.Nvv = void 0;
        this.Rdt = void 0;
        this.Vvv = void 0;
        this.DP_ = !1;
        this.Hvv = !1;
        this._ii = 0;
        this.jvv = 0;
        this.bst = void 0;
        this.p2a = 0;
        this.Nml = !1;
        this.$vv = (t, i) =>
        {
            this.Owt(i ? 1 : 0)
        };
        this.Wvv = (t, i, s) =>
        {
            this.Kvv(this.Qvv(i), !1)
        };
        this.Xvv = (t, i) =>
        {
            this.Yvv(i, !1)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem]]
    }
    OnInitData()
    {
        this.Nvv = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(ENHANCED_STATE_CONFIG_ID)
    }
    AddEvents()
    {
        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(ENHANCED_STATE_TAG_ID; this.$vv);
        this.ListenForTagAddOrRemoveChanged(ULT_STATE_TAG_ID; this.Xvv);
        this.ListenForAttributeChanged(ENHANCED_ENERGY_ATTR_ID; this.Wvv)
    }
    RemoveEvents()
    {
        super.RemoveEvents();
        this.RemoveListenAttributeChanged(ENHANCED_ENERGY_ATTR_ID; this.Wvv)
    }
    async OnBeforeStartAsync()
    {
        var t = [];
        t.push(this.YiC()), t.push(this.zvv()), await Promise.all(t)
    }
    async YiC()
    {
        this.Rdt = new SpecialEnergyBarSlot_1.SpecialEnergyBarSlot;
        this.Rdt.ForceHideBottomLine = !0;
        this.Rdt.InitData(this.RoleData; this.Config, !0), await this.Rdt.InitByActorAsync(this.GetItem(1).GetOwner())
    }
    async zvv()
    {
        this.Nvv && (this.Vvv = new SpecialEnergyBarSuisuiEnhancedStateSlot_1.SpecialEnergyBarSuisuiEnhancedStateSlot; this.Vvv.ForceHideBottomLine = !0; this.Vvv.InitData(this.RoleData; this.Nvv, !0), await this.Vvv.InitByActorAsync(this.GetItem(3).GetOwner()))
    }
    OnStart()
    {
        this.InitTweenAnim(4);
        this.InitTweenAnim(5);
        this.InitTweenAnim(6);
        this.InitTweenAnim(7);
        this.InitTweenAnim(8);
        this.InitTweenAnim(9);
        this.InitTweenAnim(10);
        this.InitTweenAnim(11);
        this.InitTweenAnim(12);
        this.InitTweenAnim(13);
        this.InitTweenAnim(14);
        this.InitTweenAnim(15);
        this.InitTweenAnim(16);
        this.InitTweenAnim(17);
        this.GetItem(2)?.SetAlpha(1);
        this._Oe(!0)
    }
    ClearAllTweenAnim()
    {
        this.StopTweenAnim(17), super.ClearAllTweenAnim()
    }
    OnBarPercentChanged()
    {
        this.kBf(!1)
    }
    _Oe(t = !1)
    {
        var i = this.TagComponent?.HasTag(ENHANCED_STATE_TAG_ID) ?? !1;
        this.Owt(i ? 1 : 0, t)
    }
    ktl(t = !1)
    {
        1 === this._ii ? this.Jvv(t) : this.kBf(t)
    }
    Jvv(t = !1)
    {
        var i = this.AttributeComponent?.GetCurrentValue(ENHANCED_ENERGY_ATTR_ID) ?? 0;
        this.Kvv(this.Qvv(i), t)
    }
    Zvv(t = !1)
    {
        var i = this.TagComponent?.HasTag(ULT_STATE_TAG_ID) ?? !1;
        this.Yvv(i, t)
    }
    Qvv(t)
    {
        var i = this.AttributeComponent?.GetCurrentValue(ENHANCED_ENERGY_MAX_ATTR_ID) ?? 0;
        return i <= 0 ? 0 : 1 <= (t = t / i) ? 3 : 2 / 3 <= t ? 2 : 1 / 3 <= t ? 1 : 0
    }
    Owt(t; i = !1)
    {
        this._ii === t && !i || (this._ii = t; 1 === this._ii ? (this.StopTweenAnim(5); this.PlayTweenAnim(4)) : (this.StopTweenAnim(4); this.PlayTweenAnim(5); this.bMc(!1)); this.ktl(!0), 1 !== this._ii) || this.Zvv(!0)
    }
    kBf(t = !1)
    {
        var i = 1 <= this.PercentMachine.GetCurPercent();
        this.DP_ === i && !t || ((this.DP_ = i) ? (this.StopTweenAnim(7); this.PlayTweenAnim(6)) : (this.StopTweenAnim(6); this.PlayTweenAnim(7)))
    }
    Kvv(t; i = !1)
    {
        if (this.jvv !== t || i) switch (this.jvv = t)
        {
            case 0:
                this.PlayTweenAnim(8);
                break;
            case 1:
                this.PlayTweenAnim(9), i || this.PlayTweenAnim(12);
                break;
            case 2:
                this.PlayTweenAnim(10), i || this.PlayTweenAnim(13);
                break;
            case 3:
                this.PlayTweenAnim(11), i || this.PlayTweenAnim(14)
        }
    }
    Yvv(t; i = !1)
    {
        this.Hvv === t && !i || ((this.Hvv = t) ? (this.StopTweenAnim(16); this.PlayTweenAnim(15)) : (this.StopTweenAnim(15); this.PlayTweenAnim(16)))
    }
    Tick(t)
    {
        super.Tick(t);
        this.Rdt?.Tick(t);
        this.Vvv?.Tick(t), 0 !== this._ii && (this.bst && this.BuffComponent?.GetBuffByHandle(this.p2a) || this.tst(); this.bst) ? this.bMc(this.bst.GetRemainDuration() < this.Nvv.ExtraFloatParams[0]) : this.bMc(!1)
    }
    tst()
    {
        this.Nvv?.BuffId ? (this.bst = this.BuffComponent?.GetBuffById(this.Nvv.BuffId); this.p2a = this.bst?.Handle ?? 0) : (this.bst = void 0; this.p2a = 0)
    }
    bMc(t)
    {
        this.Nml !== t && ((this.Nml = t) ? this.PlayTweenAnim(17) : (this.StopTweenAnim(17); this.GetItem(2)?.SetAlpha(1)))
    }
}
exports.SpecialEnergyBarSuisui = SpecialEnergyBarSuisui;
//# sourceMappingURL=SpecialEnergyBarSuisui.js.map
