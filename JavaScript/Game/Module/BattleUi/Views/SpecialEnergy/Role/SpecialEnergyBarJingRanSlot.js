"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarJingRanSlot = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
SpecialEnergyBarSlotItem_1 = require("../SpecialEnergyBarSlotItem");
BASE_BG_EFFECT_LENGTH = .4;
DEFAULT_FADE_OUT_TIME = 1.2;
DEFAULT_CONSUME_TIME = .5;
class SpecialEnergyBarJingRanSlotItem extends SpecialEnergyBarSlotItem_1.SpecialEnergyBarSlotItem
{
    constructor()
    {
        super(...arguments);
        this.lTy = 0;
        this._Ty = !1;
        this.EHy = void 0
    }
    OnStart()
    {
        super.OnStart();
        this.GetUiNiagara(9).SetUIActive(!1);
        this.GetUiNiagara(3).SetUIActive(!1);
        this.GetUiNiagara(4).SetUIActive(!1);
        this.GetUiNiagara(10).SetUIActive(!1);
        this.lTy = this.GetUiNiagara(9).GetAnchorOffsetX()
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([9, UE.UINiagara]);
        this.ComponentRegisterInfos.push([10, UE.UINiagara])
    }
    UpdateConsumePercent(t)
    {
        this.GetUiNiagara(9).SetNiagaraVarFloat("Dissolve", t)
    }
    EnableFullEffect(t)
    {
        this.EHy !== t && (this.EHy = t; this.GetUiNiagara(3).SetUIActive(t); this.GetUiNiagara(4).SetUIActive(t); this.GetUiNiagara(10).SetUIActive(t); this.SetFullEffectAlpha(t ? 1 : 0); this.GetSprite(0).SetUIActive(!t); this.GetSprite(7).SetUIActive(!0); this.GetSprite(8).SetUIActive(!t); this.GetSprite(1).SetUIActive(!t); this.State = 3)
    }
    SetFullEffectAlpha(t)
    {
        this.GetUiNiagara(3).SetAlpha(t);
        this.GetUiNiagara(4).SetAlpha(t);
        this.GetUiNiagara(10).SetAlpha(t)
    }
    SetConsumeEffectAlpha(t)
    {
        this.GetUiNiagara(9).SetAlpha(t)
    }
    UpdateTextEffectPercent(t)
    {
        this.GetUiNiagara(10).SetNiagaraVarFloat("Dissolve", t)
    }
    SetConsumeEffectActive(t)
    {
        this._Ty !== t && (this.GetUiNiagara(9).SetUIActive(t); this.SetConsumeEffectAlpha(t ? 1 : 0); this._Ty = t)
    }
    SetConsumeEffectOffsetX(t)
    {
        let i = t;
        1 < (i = i < 0 ? 0 : i) && (i = 1);
        var t = this.GetUiNiagara(9);
        s = this.GetItem(9)?.Width ?? this.GetRootItem().Width;
        t.SetAnchorOffsetX(this.lTy + s * i)
    }
}
class SpecialEnergyBarJingRanSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{
    constructor()
    {
        super(...arguments);
        this.Thp = !1;
        this._Ty = !1;
        this.LO0 = 0;
        this.wzd = 0;
        this.guS = !1;
        this.puS = !1;
        this.W1e = 0;
        this.vuS = 0;
        this.yuS = 0;
        this.SuS = 0;
        this.eXe = 0
    }
    MarkStateChange()
    {
        this.puS = !1
    }
    SetStrengthState(t)
    {
        this.guS !== t && (this.guS = t; this.puS = !1; this.SetUseEffectMode(this.guS ? 1 : 0))
    }
    async InitSlotItem(t)
    {
        var i = new SpecialEnergyBarJingRanSlotItem;
        await i.CreateThenShowByActorAsync(t.GetOwner());
        this.SlotItemList.push(i)
    }
    OnInitData()
    {
        super.OnInitData();
        this.LO0 = this.GetTargetAttributePercent();
        this.W1e = this.Config?.ExtraFloatParams[0] ?? DEFAULT_FADE_OUT_TIME;
        this.vuS = this.Config?.ExtraFloatParams[1] ?? DEFAULT_CONSUME_TIME
    }
    OnStart()
    {
        this.OverrideColor = !0;
        for (let t = 0; t < this.SlotItemList.length;
            ++t) this.HPy(t; this.Config.EffectColor; this.Config.PointColor);
        super.OnStart()
    }
    HPy(t, i, s)
    {
        this.SlotItemList[t].SetBarColor(UE.Color.FromHex(i));
        this.SlotItemList[t].SetPointColor(UE.Color.FromHex(s))
    }
    OnAttributeChanged()
    {
        this.LO0 = this.GetTargetAttributePercent();
        this.OnBarPercentChanged()
    }
    OnMaxAttributeChanged()
    {
        this.LO0 = this.GetTargetAttributePercent();
        this.OnBarPercentChanged()
    }
    dTy(t)
    {
        var i = this.LO0;
        let s = t / this.SlotNum;
        h = (t + 1) / this.SlotNum;
        return this.wzd < h && (h = this.wzd), i > s && (s = i), (h - s) * this.SlotNum
    }
    Tick(t)
    {
        super.Tick(t);
        this.IsPlayingConsumeAnim() && (t = t / TimeUtil_1.TimeUtil.InverseMillisecond; this.i1i(t); this.D_e(t); this.MuS(t); this.IsPlayingConsumeAnim() || this.RefreshBarPercent(!1))
    }
    RefreshBarPercent(i)
    {
        if (!this.IsPlayingConsumeAnim() || !this.guS)
        {
            var s = this.LO0;
            t = this.wzd;
            h = this.guS;
            e = (t <= s ? (this.mTy(!1); this.EuS(1)) : h && (this.mTy(!0); this.yuS = this.W1e; this.SuS = this.vuS; this.puS = !0; this.eXe = 0); this.GetKeyEnable());
            for (let t = 0; t < this.SlotItemList.length; t++)
            {
                var r = this.SlotItemList[t];
                a = s * this.SlotNum - t;
                n = (r.EnableFullEffect(e || this.IsPlayingConsumeAnim()), e || this.IsPlayingConsumeAnim() ? (r.UpdatePercentWithFullEffect(a, a * BASE_BG_EFFECT_LENGTH, i), r.UpdateTextEffectPercent(a)) : r.UpdatePercentWithFullEffectEnable(a, !1); r.SetConsumeEffectOffsetX(a); this.dTy(t));
                r.UpdateConsumePercent(n), h && r.UpdateUseEffectByMode(a, i)
            }
            this.KeyItem?.RefreshKeyEnable(e, i);
            this.wzd = s
        }
    }
    EuS(i)
    {
        for (let t = 0; t < this.SlotItemList.length; t++)
        {
            var s = this.SlotItemList[t];
            s?.SetFullEffectAlpha(i), s?.SetConsumeEffectAlpha(i)
        }
    }
    mTy(i)
    {
        if (this._Ty !== i)
        {
            for (let t = 0; t < this.SlotItemList.length; t++) this.SlotItemList[t].SetConsumeEffectActive(i);
            this._Ty = i
        }
    }
    SetKeyEnable(t)
    {
        this.Thp = t;
        this.KeyItem?.RefreshKeyEnable(t, !0);
        this.RefreshBarPercent(!1)
    }
    i1i(t)
    {
        if (!(this.SuS <= 0))
        {
            this.SuS = this.SuS - t;
            var i = MathUtils_1.MathUtils.Clamp(this.SuS / this.vuS, 0, 1);
            for (let t = 0; t < this.SlotItemList.length; t++) this.SlotItemList[t].SetConsumeEffectAlpha(i)
        }
    }
    D_e(t)
    {
        if (!(this.yuS <= 0))
        {
            this.yuS = this.yuS - t;
            var i = MathUtils_1.MathUtils.Clamp(this.yuS / this.W1e, 0, 1);
            for (let t = 0; t < this.SlotItemList.length; t++) this.SlotItemList[t].SetFullEffectAlpha(i)
        }
    }
    MuS(t)
    {
        this.puS && (this.eXe = this.eXe + t; this.eXe >= this.W1e + .15) && (this.puS = !1)
    }
    IsPlayingConsumeAnim()
    {
        return 0 < this.yuS || 0 < this.SuS || this.puS
    }
    GetKeyEnable()
    {
        return this.Thp
    }
}
exports.SpecialEnergyBarJingRanSlot = SpecialEnergyBarJingRanSlot;
//# sourceMappingURL=SpecialEnergyBarJingRanSlot.js.map
