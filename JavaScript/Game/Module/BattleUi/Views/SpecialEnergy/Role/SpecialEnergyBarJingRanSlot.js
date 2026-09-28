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
        this.Yvy = 0;
        this.zvy = !1;
        this.PNy = void 0
    }
    OnStart()
    {
        super.OnStart();
        this.GetUiNiagara(9).SetUIActive(!1);
        this.GetUiNiagara(3).SetUIActive(!1);
        this.GetUiNiagara(4).SetUIActive(!1);
        this.GetUiNiagara(10).SetUIActive(!1);
        this.Yvy = this.GetUiNiagara(9).GetAnchorOffsetX()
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
        this.PNy !== t && (this.PNy = t; this.GetUiNiagara(3).SetUIActive(t); this.GetUiNiagara(4).SetUIActive(t); this.GetUiNiagara(10).SetUIActive(t); this.SetFullEffectAlpha(t ? 1 : 0); this.GetSprite(0).SetUIActive(!t); this.GetSprite(7).SetUIActive(!0); this.GetSprite(8).SetUIActive(!t); this.GetSprite(1).SetUIActive(!t); this.State = 3)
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
        this.zvy !== t && (this.GetUiNiagara(9).SetUIActive(t); this.SetConsumeEffectAlpha(t ? 1 : 0); this.zvy = t)
    }
    SetConsumeEffectOffsetX(t)
    {
        let i = t;
        1 < (i = i < 0 ? 0 : i) && (i = 1);
        var t = this.GetUiNiagara(9);
        s = this.GetItem(9)?.Width ?? this.GetRootItem().Width;
        t.SetAnchorOffsetX(this.Yvy + s * i)
    }
}
class SpecialEnergyBarJingRanSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{
    constructor()
    {
        super(...arguments);
        this.Thp = !1;
        this.zvy = !1;
        this.LO0 = 0;
        this.wzd = 0;
        this.BtS = !1;
        this.qtS = !1;
        this.W1e = 0;
        this.OtS = 0;
        this.FtS = 0;
        this.NtS = 0;
        this.eXe = 0
    }
    MarkStateChange()
    {
        this.qtS = !1
    }
    SetStrengthState(t)
    {
        this.BtS !== t && (this.BtS = t; this.qtS = !1; this.SetUseEffectMode(this.BtS ? 1 : 0))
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
        this.OtS = this.Config?.ExtraFloatParams[1] ?? DEFAULT_CONSUME_TIME
    }
    OnStart()
    {
        this.OverrideColor = !0;
        for (let t = 0; t < this.SlotItemList.length;
            ++t) this._Ty(t; this.Config.EffectColor; this.Config.PointColor);
        super.OnStart()
    }
    _Ty(t, i, s)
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
    eyy(t)
    {
        var i = this.LO0;
        let s = t / this.SlotNum;
        h = (t + 1) / this.SlotNum;
        return this.wzd < h && (h = this.wzd), i > s && (s = i), (h - s) * this.SlotNum
    }
    Tick(t)
    {
        super.Tick(t);
        this.IsPlayingConsumeAnim() && (t = t / TimeUtil_1.TimeUtil.InverseMillisecond; this.i1i(t); this.D_e(t); this.VtS(t); this.IsPlayingConsumeAnim() || this.RefreshBarPercent(!1))
    }
    RefreshBarPercent(i)
    {
        if (!this.IsPlayingConsumeAnim() || !this.BtS)
        {
            var s = this.LO0;
            t = this.wzd;
            h = this.BtS;
            e = (t <= s ? (this.tyy(!1); this.HtS(1)) : h && (this.tyy(!0); this.FtS = this.W1e; this.NtS = this.OtS; this.qtS = !0; this.eXe = 0); this.GetKeyEnable());
            for (let t = 0; t < this.SlotItemList.length; t++)
            {
                var r = this.SlotItemList[t];
                a = s * this.SlotNum - t;
                n = (r.EnableFullEffect(e || this.IsPlayingConsumeAnim()), e || this.IsPlayingConsumeAnim() ? (r.UpdatePercentWithFullEffect(a, a * BASE_BG_EFFECT_LENGTH, i), r.UpdateTextEffectPercent(a)) : r.UpdatePercentWithFullEffectEnable(a, !1); r.SetConsumeEffectOffsetX(a); this.eyy(t));
                r.UpdateConsumePercent(n), h && r.UpdateUseEffectByMode(a, i)
            }
            this.KeyItem?.RefreshKeyEnable(e, i);
            this.wzd = s
        }
    }
    HtS(i)
    {
        for (let t = 0; t < this.SlotItemList.length; t++)
        {
            var s = this.SlotItemList[t];
            s?.SetFullEffectAlpha(i), s?.SetConsumeEffectAlpha(i)
        }
    }
    tyy(i)
    {
        if (this.zvy !== i)
        {
            for (let t = 0; t < this.SlotItemList.length; t++) this.SlotItemList[t].SetConsumeEffectActive(i);
            this.zvy = i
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
        if (!(this.NtS <= 0))
        {
            this.NtS = this.NtS - t;
            var i = MathUtils_1.MathUtils.Clamp(this.NtS / this.OtS, 0, 1);
            for (let t = 0; t < this.SlotItemList.length; t++) this.SlotItemList[t].SetConsumeEffectAlpha(i)
        }
    }
    D_e(t)
    {
        if (!(this.FtS <= 0))
        {
            this.FtS = this.FtS - t;
            var i = MathUtils_1.MathUtils.Clamp(this.FtS / this.W1e, 0, 1);
            for (let t = 0; t < this.SlotItemList.length; t++) this.SlotItemList[t].SetFullEffectAlpha(i)
        }
    }
    VtS(t)
    {
        this.qtS && (this.eXe = this.eXe + t; this.eXe >= this.W1e + .15) && (this.qtS = !1)
    }
    IsPlayingConsumeAnim()
    {
        return 0 < this.FtS || 0 < this.NtS || this.qtS
    }
    GetKeyEnable()
    {
        return this.Thp
    }
}
exports.SpecialEnergyBarJingRanSlot = SpecialEnergyBarJingRanSlot;
//# sourceMappingURL=SpecialEnergyBarJingRanSlot.js.map
