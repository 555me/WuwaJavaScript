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
DEFAULT_CONSUME_SPEED = 2;
DEFAULT_FADE_OUT_THRESHOLD = .2;
DEFAULT_FADE_OUT_LOWEST_ALPHA = .25;
class SpecialEnergyBarJingRanSlotItem extends SpecialEnergyBarSlotItem_1.SpecialEnergyBarSlotItem
{
    constructor()
    {
        super(...arguments);
        this.IJv = 0;
        this.TJv = !1;
        this.soy = void 0
    }
    OnStart()
    {
        super.OnStart();
        this.GetUiNiagara(9).SetUIActive(!1);
        this.GetUiNiagara(3).SetUIActive(!1);
        this.GetUiNiagara(4).SetUIActive(!1);
        this.GetUiNiagara(10).SetUIActive(!1);
        this.IJv = this.GetUiNiagara(9).GetAnchorOffsetX()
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
        this.soy !== t && (this.soy = t; this.GetUiNiagara(3).SetUIActive(t); this.GetUiNiagara(4).SetUIActive(t); this.GetUiNiagara(10).SetUIActive(t); this.SetFullEffectAlpha(t ? 1 : 0); this.SetConsumeEffectAlpha(t ? 1 : 0); this.GetSprite(0).SetUIActive(!t); this.GetSprite(7).SetUIActive(!0); this.GetSprite(8).SetUIActive(!t); this.GetSprite(1).SetUIActive(!t); this.State = 3)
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
        this.TJv !== t && (this.GetUiNiagara(9).SetUIActive(t); this.TJv = t)
    }
    SetConsumeEffectOffsetX(t)
    {
        let i = t;
        1 < (i = i < 0 ? 0 : i) && (i = 1);
        var t = this.GetUiNiagara(9);
        s = this.GetItem(9)?.Width ?? this.GetRootItem().Width;
        t.SetAnchorOffsetX(this.IJv + s * i)
    }
}
class SpecialEnergyBarJingRanSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{
    constructor()
    {
        super(...arguments);
        this.Thp = !1;
        this.RJv = 0;
        this.LJv = DEFAULT_CONSUME_SPEED;
        this.Soy = DEFAULT_FADE_OUT_THRESHOLD;
        this.Moy = DEFAULT_FADE_OUT_LOWEST_ALPHA;
        this.TJv = !1;
        this.NO0 = 0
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
        this.NO0 = this.GetTargetAttributePercent();
        this.LJv = this.Config?.ExtraFloatParams[0] ?? DEFAULT_CONSUME_SPEED;
        this.Soy = this.Config?.ExtraFloatParams[1] ?? DEFAULT_FADE_OUT_THRESHOLD;
        this.Moy = this.Config?.ExtraFloatParams[2] ?? DEFAULT_FADE_OUT_LOWEST_ALPHA
    }
    OnStart()
    {
        this.OverrideColor = !0;
        this.SetUseEffectMode(1);
        for (let t = 0; t < this.SlotItemList.length;
            ++t) this.aoy(t; this.Config.EffectColor; this.Config.PointColor);
        super.OnStart()
    }
    aoy(t, i, s)
    {
        this.SlotItemList[t].SetBarColor(UE.Color.FromHex(i));
        this.SlotItemList[t].SetPointColor(UE.Color.FromHex(s))
    }
    OnAttributeChanged()
    {
        this.NO0 = this.GetTargetAttributePercent();
        this.OnBarPercentChanged()
    }
    OnMaxAttributeChanged()
    {
        this.NO0 = this.GetTargetAttributePercent();
        this.OnBarPercentChanged()
    }
    wJv(t)
    {
        var i = this.NO0;
        let s = t / this.SlotNum;
        e = (t + 1) / this.SlotNum;
        return this.RJv < e && (e = this.RJv), i > s && (s = i), (e - s) * this.SlotNum
    }
    Tick(t)
    {
        if (super.Tick(t); this.TJv)
        {
            var i = this.NO0;
            if (this.RJv <= i) this.RefreshBarPercent(!1);
            else
            {
                this.RJv = this.RJv - t / TimeUtil_1.TimeUtil.InverseMillisecond * this.LJv;
                this.RJv < i && (this.RJv = i);
                for (let t = 0; t < this.SlotItemList.length; t++)
                {
                    var s = this.SlotItemList[t];
                    e = this.wJv(t);
                    e = (s.UpdateConsumePercent(e); this.Eoy());
                    s.SetFullEffectAlpha(e);
                    s.SetConsumeEffectAlpha(e)
                }
            }
        }
    }
    RefreshBarPercent(i)
    {
        var s = this.NO0;
        e = (this.RJv <= s ? (this.bJv(!1); this.RJv = s) : this.bJv(!0); this.GetKeyEnable());
        for (let t = 0; t < this.SlotItemList.length; t++)
        {
            var h;
            r = this.SlotItemList[t];
            E = s * this.SlotNum - t;
            r.EnableFullEffect(e || this.TJv), e || this.TJv ? (r.UpdatePercentWithFullEffect(E, E * BASE_BG_EFFECT_LENGTH, i), r.UpdateTextEffectPercent(E); r.SetConsumeEffectOffsetX(E); h = this.wJv(t), r.UpdateConsumePercent(h)) : r.UpdatePercentWithFullEffectEnable(E, !1), r.UpdateUseEffectByMode(E, i)
        }
        this.KeyItem?.RefreshKeyEnable(e, i)
    }
    Eoy()
    {
        var t = this.NO0;
        t = this.RJv - t;
        return t > this.Soy ? 1 : MathUtils_1.MathUtils.Clamp(t / this.Soy; this.Moy, 1)
    }
    bJv(i)
    {
        if (this.TJv !== i)
        {
            for (let t = 0; t < this.SlotItemList.length; t++) this.SlotItemList[t].SetConsumeEffectActive(i);
            this.TJv = i
        }
    }
    SetKeyEnable(t)
    {
        this.Thp = t;
        this.KeyItem?.RefreshKeyEnable(t, !0);
        this.RefreshBarPercent(!1)
    }
    IsPlayingConsumeAnim()
    {
        return this.TJv
    }
    GetKeyEnable()
    {
        return this.Thp
    }
}
exports.SpecialEnergyBarJingRanSlot = SpecialEnergyBarJingRanSlot;
//# sourceMappingURL=SpecialEnergyBarJingRanSlot.js.map
