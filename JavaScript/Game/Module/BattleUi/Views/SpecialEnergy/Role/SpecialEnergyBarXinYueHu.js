"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarXinYueHu = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../../Manager/ModelManager");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarXinYueHuPillar_1 = require("./SpecialEnergyBarXinYueHuPillar");
SpecialEnergyBarXinYueHuSlot_1 = require("./SpecialEnergyBarXinYueHuSlot");
SpecialEnergyBarXinYueHuStar_1 = require("./SpecialEnergyBarXinYueHuStar");
NORMAL_CONFIG_ID = 131101;
MORPH_CONFIG_ID = 131102;
PILLAR_NUM = 8;
FORCE_EFFECT_BASE_PERCENT = 16 / 41;
morphUnlockId = 1569250026;
morphTagId = -1279261843;
secondMorphUnlockId = -956413290;
subTagId = 2073522598;
starTagId = -1070372713;
class SpecialEnergyBarXinYueHu extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{
    constructor()
    {
        super(...arguments);
        this.ps1 = void 0;
        this.fMc = void 0;
        this.pMc = void 0;
        this.vs1 = void 0;
        this._ii = 0;
        this.myS = void 0;
        this.gyS = 0;
        this.$0C = void 0;
        this.fyS = 0;
        this.CyS = !1;
        this.AXp = !1;
        this.pyS = !1;
        this.vyS = !1;
        this.bTS = !1;
        this.yyS = -1;
        this.ldm = [!1, !1];
        this.SyS = [];
        this.Nml = !1;
        this.MyS = -1;
        this.FA_ = [];
        this.EyS = void 0;
        this.IyS = (i, t) =>
        {
            this.CyS = t;
            this.TyS();
            this.GetItem(14)?.SetUIActive(this.CyS)
        };
        this.Ss1 = (i, t) =>
        {
            this.AXp = t;
            this._Oe()
        };
        this.RyS = (i, t) =>
        {
            this.pyS = t;
            this._Oe()
        };
        this._dm = (i, t) =>
        {
            this.vyS = t;
            this._Oe()
        };
        this.PTS = (i, t) =>
        {
            this.bTS = t
        };
        this.udm = (i, t) =>
        {
            this.ldm[i] = 1 <= t;
            this.TyS();
            1 === i && this.GetItem(15)?.SetUIActive(this.ldm[1])
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UISprite], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UINiagara]]
    }
    OnInitData()
    {
        this.ps1 = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(MORPH_CONFIG_ID);
        this.fMc = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(NORMAL_CONFIG_ID)
    }
    async OnBeforeStartAsync()
    {
        await Promise.all([this.InitBarItem();
this.InitKeyItem(this.GetItem(9))])
    }
    async InitBarItem()
    {
        this.pMc = new SpecialEnergyBarXinYueHuSlot_1.SpecialEnergyBarXinYueHuSlot;
        this.pMc.InitData(this.RoleData; this.fMc);
        this.pMc.ForceHideBottomLine = !0;
        this.pMc.ForceEffectBasePercent = FORCE_EFFECT_BASE_PERCENT;
        this.pMc.PercentCallback = this.udm;
        this.pMc.Index = 0, await this.pMc.InitByActorAsync(this.GetItem(1).GetOwner());
        this.vs1 = new SpecialEnergyBarXinYueHuSlot_1.SpecialEnergyBarXinYueHuSlot;
        this.vs1.InitData(this.RoleData; this.ps1);
        this.vs1.ForceHideBottomLine = !0;
        this.vs1.ForceEffectBasePercent = FORCE_EFFECT_BASE_PERCENT;
        this.vs1.PercentCallback = this.udm;
        this.vs1.Index = 1, await this.vs1.InitByActorAsync(this.GetItem(10).GetOwner());
        var i = new SpecialEnergyBarXinYueHuStar_1.SpecialEnergyBarXinYueHuStar;
        i = (await i.CreateThenShowByActorAsync(this.GetItem(16).GetOwner()); this.FA_.push(i), new SpecialEnergyBarXinYueHuStar_1.SpecialEnergyBarXinYueHuStar);
        await i.CreateThenShowByActorAsync(this.GetItem(17).GetOwner());
        this.FA_.push(i);
        this.EyS = new SpecialEnergyBarXinYueHuPillar_1.SpecialEnergyBarXinYueHuPillar, await this.EyS.InitAsync(PILLAR_NUM; this.GetItem(7); this.GetUiNiagara(19))
    }
    OnStart()
    {
        this.InitTweenAnim(11);
        this.InitTweenAnim(12);
        this.InitTweenAnim(18);
        for (let i = 2; i <= 5; i++) this.SyS.push(this.GetItem(i));
        for (const i of this.SyS) i.SetUIActive(!1);
        this.CyS = this.TagComponent?.HasTag(morphUnlockId) ?? !1;
        this.AXp = this.TagComponent?.HasTag(morphTagId) ?? !1;
        this.pyS = this.TagComponent?.HasTag(secondMorphUnlockId) ?? !1;
        this.vyS = this.TagComponent?.HasTag(subTagId) ?? !1;
        this.bTS = this.TagComponent?.HasTag(starTagId) ?? !1;
        this._Oe(!0);
        this.OnBarPercentChanged();
        this.cdm(!0);
        this.mIS();
        this.Odl(!0)
    }
    AddEvents()
    {
        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(morphUnlockId; this.IyS);
        this.ListenForTagAddOrRemoveChanged(morphTagId; this.Ss1);
        this.ListenForTagAddOrRemoveChanged(secondMorphUnlockId; this.RyS);
        this.ListenForTagAddOrRemoveChanged(subTagId; this._dm);
        this.ListenForTagAddOrRemoveChanged(starTagId; this.PTS)
    }
    ClearAllTweenAnim()
    {
        this.StopTweenAnim(18), super.ClearAllTweenAnim()
    }
    OnBeforeDestroy()
    {
        this.EyS?.Destroy();
        this.EyS = void 0, super.OnBeforeDestroy()
    }
    mIS()
    {
        this.GetItem(14)?.SetUIActive(this.CyS);
        this.GetItem(15)?.SetUIActive(this.ldm[1])
    }
    OnKeyEnableChanged()
    {
        this.Odl()
    }
    Odl(i = !1)
    {
        var t = this.GetKeyEnable();
        this.KeyItem?.RefreshKeyEnable(t, i)
    }
    OnBarPercentChanged()
    {
        2 === this._ii && this.EyS?.OnBarPercentChanged(this.PercentMachine.GetTargetPercent())
    }
    cdm(i = !1)
    {
        let t = 0;
        (t = 2 === this._ii && (this.myS && this.BuffComponent?.GetBuffByHandle(this.gyS) || this.LyS(); this.myS) ? this.myS.GetRemainDuration() / this.myS.Duration : t) === this.yyS && !i || (this.yyS = t; this.GetSprite(8)?.SetFillAmount(t))
    }
    wyS(i)
    {
        if (this.bTS)
            if (this.$0C && this.BuffComponent?.GetBuffByHandle(this.fyS) || this.byS(); this.$0C)
            {
                var t = this.$0C.GetRemainDuration();
                s = Math.ceil(t / this.$0C.Duration * SpecialEnergyBarXinYueHuStar_1.SpecialEnergyBarXinYueHuStar.StarTotalNum);
                for (const h of this.FA_) h.SetStarNum(s)
            }
        else
            for (const e of this.FA_) e.SetStarNum(0);
        else
            for (const r of this.FA_) r.SetStarNum(0);
        for (const a of this.FA_) a.Tick(i)
    }
    TyS(i = !1)
    {
        this.SyS.length <= 0 || (0 === this._ii ? this.CyS || this.ldm[0] ? this.PyS(1, i) : this.PyS(0, i) : 1 === this._ii && (this.pyS ? this.PyS(3, i) : this.PyS(2, i)))
    }
    PyS(i; t = !1)
    {
        this.MyS === i && !t || (0 <= this.MyS && this.SyS[this.MyS].SetUIActive(!1); this.MyS = i; this.SyS[this.MyS].SetUIActive(!0))
    }
    _Oe(i = !1)
    {
        this.vyS ? this.Owt(2, i) : this.AXp ? this.Owt(1, i) : this.Owt(0, i)
    }
    Owt(i; t = !1)
    {
        var s;
        i === this._ii && !t || (s = this._ii; this._ii = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "心月狐能量条改变状态", ["强化", i]); this.GetItem(0).SetUIActive(0 === this._ii || 1 === this._ii); this.GetItem(6).SetUIActive(2 === this._ii); this.pMc.SetVisible(0 === this._ii, 2); this.vs1.SetVisible(1 === this._ii, 2), t || (2 === this._ii && 2 !== s ? (this.StopTweenAnim(12); this.PlayTweenAnim(11)) : 2 !== this._ii && 2 === s && (this.StopTweenAnim(11); this.PlayTweenAnim(12))); 2 === this._ii && this.EyS?.InitByBarPercent(this.PercentMachine.GetTargetPercent()); this.TyS(t))
    }
    Tick(i)
    {
        super.Tick(i);
        this.pMc?.Tick(i);
        this.vs1?.Tick(i);
        this.cdm();
        this.wyS(i);
        this.AyS()
    }
    LyS()
    {
        0 !== this.Config.BuffId ? (this.myS = this.BuffComponent?.GetBuffById(this.Config.BuffId); this.gyS = this.myS?.Handle ?? 0) : (this.myS = void 0; this.gyS = 0)
    }
    byS()
    {
        0 !== this.ps1.BuffId ? (this.$0C = this.BuffComponent?.GetBuffById(this.ps1.BuffId); this.fyS = this.$0C?.Handle ?? 0) : (this.$0C = void 0; this.fyS = 0)
    }
    AyS()
    {
        if (0 === this._ii) this.bMc(!1);
        else if (1 === this._ii)
        {
            var t = this.$0C?.GetRemainDuration() ?? 0;
            let i = 0;
            0 < t && (i = Math.ceil(t / this.$0C.Duration * SpecialEnergyBarXinYueHuStar_1.SpecialEnergyBarXinYueHuStar.StarTotalNum));
            this.bMc(0 < t && t < this.ps1.ExtraFloatParams[0] && i <= 1)
        }
        else 2 === this._ii && (t = this.myS?.GetRemainDuration() ?? 0; this.bMc(0 < t && t < this.Config.ExtraFloatParams[0]))
    }
    bMc(i)
    {
        this.Nml !== i && ((this.Nml = i) ? this.PlayTweenAnim(18) : (this.StopTweenAnim(18); this.GetItem(0)?.SetAlpha(1); this.GetItem(6)?.SetAlpha(1)))
    }
}
exports.SpecialEnergyBarXinYueHu = SpecialEnergyBarXinYueHu;
//# sourceMappingURL=SpecialEnergyBarXinYueHu.js.map
