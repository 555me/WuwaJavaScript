"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarSuoMing = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CharacterAttributeTypes_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
SpecialEnergyBarSuoMingSlot_1 = require("./SpecialEnergyBarSuoMingSlot");
STRENGTH_CONFIG_ID = 131201;
stateStrengthTagId = -461305797;
stateFinalTagId = -398394706;
prepareTriggerFinalTagId = 1661457745;
STRENGTH_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2;
MAX_STRENGTH_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max;
class SpecialEnergyBarSuoMing extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{
    constructor()
    {
        super(...arguments);
        this.JsS = void 0;
        this._ii = 3;
        this.pMc = void 0;
        this.ZsS = void 0;
        this.bst = void 0;
        this.p2a = 0;
        this.Nml = !1;
        this.rdt = 0;
        this.ktS = (t, i) =>
        {
            this._Oe()
        };
        this.iyM = (t, i) =>
        {
            i ? (this.ZsS?.UpdateFinalStateRemainingPercent(1); this.PlayTweenAnim(14)) : (1 === this._ii && (this.StopTweenAnim(14); this.PlayTweenAnim(11)); 2 === this._ii && (this.StopTweenAnim(14); this.PlayTweenAnim(12)));
            this.ZsS?.SetIsInPrepareState(i)
        };
        this.eaS = (t, i, s) =>
        {
            this.taS()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UITexture], [6, UE.UITexture], [7, UE.UITexture], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem]]
    }
    OnInitData()
    {
        this.JsS = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(STRENGTH_CONFIG_ID)
    }
    AddEvents()
    {
        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(stateStrengthTagId; this.ktS);
        this.ListenForTagAddOrRemoveChanged(stateFinalTagId; this.ktS);
        this.ListenForTagAddOrRemoveChanged(prepareTriggerFinalTagId; this.iyM);
        this.ListenForAttributeChanged(STRENGTH_ATTR_ID; this.eaS);
        this.ListenForAttributeChanged(MAX_STRENGTH_ATTR_ID; this.eaS)
    }
    iaS(t, i)
    {
        t = this.AttributeComponent.GetCurrentValue(t);
        i = this.AttributeComponent.GetCurrentValue(i);
        return 0 < i ? t / i : 0
    }
    taS()
    {
        var t = this.iaS(STRENGTH_ATTR_ID, MAX_STRENGTH_ATTR_ID);
        i = this.iaS(this.Config.AttributeId; this.Config.MaxAttributeId);
        this.GetTexture(6)?.SetUIActive(0 < t);
        this.GetTexture(7)?.SetUIActive(1 <= t && 1 <= i)
    }
    async OnBeforeStartAsync()
    {
        await this.YiC()
    }
    async YiC()
    {
        this.pMc = new SpecialEnergyBarSlot_1.SpecialEnergyBarSlot;
        this.pMc.InitData(this.RoleData; this.Config);
        this.pMc.ForceHideBottomLine = !0, await this.pMc.InitByActorAsync(this.GetItem(0).GetOwner());
        this.ZsS = new SpecialEnergyBarSuoMingSlot_1.SpecialEnergyBarSuoMingSlot;
        this.ZsS.InitData(this.RoleData; this.JsS);
        this.ZsS.ForceHideBottomLine = !0, await this.ZsS.InitByActorAsync(this.GetItem(1).GetOwner())
    }
    OnStart()
    {
        this.InitTweenAnim(8);
        this.InitTweenAnim(9);
        this.InitTweenAnim(10);
        this.InitTweenAnim(11);
        this.InitTweenAnim(12);
        this.InitTweenAnim(13);
        this.InitTweenAnim(14);
        this.PlayTweenAnim(8);
        this._Oe();
        this.taS()
    }
    Tick(t)
    {
        super.Tick(t);
        this.pMc?.Tick(t);
        this.ZsS?.Tick(t);
        this.tst();
        this.raS();
        this.oaS()
    }
    _Oe()
    {
        this.TagComponent?.HasTag(stateFinalTagId) ? this.Owt(2) : this.TagComponent?.HasTag(stateStrengthTagId) ? this.Owt(1) : this.Owt(0)
    }
    Owt(t)
    {
        this._ii !== t && (this.GetItem(0)?.SetUIActive(0 === t); this.GetItem(1)?.SetUIActive(0 !== t); this.naS(this._ii, t); this._ii = t; this.OnBarPercentChanged(); this.ZsS?.SetIsInFinalState(2 === t))
    }
    naS(t, i)
    {
        3 !== t && 0 === i && (this.StopTweenAnim(11); this.StopTweenAnim(12); this.PlayTweenAnim(10));
        1 === i && (this.StopTweenAnim(14); this.StopTweenAnim(10); this.StopTweenAnim(12); this.StopTweenAnim(8); this.rdt < 1 && 0 === t && this.PlayTweenAnim(9); this.PlayTweenAnim(11));
        2 === i && (this.StopTweenAnim(14); this.StopTweenAnim(10); this.StopTweenAnim(11); this.StopTweenAnim(8); this.PlayTweenAnim(12))
    }
    OnBarPercentChanged()
    {
        var t = this.PercentMachine.GetCurPercent();
        0 === this._ii ? (this.rdt < 1 && 1 <= t && (this.StopTweenAnim(8); this.PlayTweenAnim(9)), 1 <= this.rdt && t < 1 && (this.StopTweenAnim(9); this.PlayTweenAnim(8))) : this.taS();
        this.rdt = t
    }
    raS()
    {
        var t = 2 === this._ii && void 0 !== this.bst && this.bst.GetRemainDuration() < this.JsS.ExtraFloatParams[0];
        this.bMc(t)
    }
    oaS()
    {
        if (2 === this._ii)
        {
            let t = 0;
            2 === this._ii && this.bst && 0 < this.bst.Duration && (t = this.bst.GetRemainDuration() / this.bst.Duration);
            this.ZsS?.UpdateFinalStateRemainingPercent(t)
        }
    }
    tst()
    {
        2 !== this._ii || this.bst && this.BuffComponent?.GetBuffByHandle(this.p2a) || (this.JsS?.BuffId ? (this.bst = this.BuffComponent?.GetBuffById(this.JsS.BuffId); this.p2a = this.bst?.Handle ?? 0) : (this.bst = void 0; this.p2a = 0))
    }
    bMc(t)
    {
        this.Nml !== t && ((this.Nml = t) ? this.PlayTweenAnim(13) : (this.StopTweenAnim(13); this.GetItem(0).SetAlpha(1); this.GetItem(1).SetAlpha(1)))
    }
    ClearAllTweenAnim()
    {
        this.StopTweenAnim(13), super.ClearAllTweenAnim()
    }
}
exports.SpecialEnergyBarSuoMing = SpecialEnergyBarSuoMing;
//# sourceMappingURL=SpecialEnergyBarSuoMing.js.map
