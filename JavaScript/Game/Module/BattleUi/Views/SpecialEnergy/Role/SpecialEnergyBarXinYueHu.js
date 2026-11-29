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
        this.A5S = void 0;
        this.U5S = 0;
        this.$0C = void 0;
        this.x5S = 0;
        this.B5S = !1;
        this.AXp = !1;
        this.k5S = !1;
        this.G5S = !1;
        this.PWS = !1;
        this.O5S = -1;
        this.ldm = [!1, !1];
        this.q5S = [];
        this.Nml = !1;
        this.F5S = -1;
        this.FA_ = [];
        this.N5S = void 0;
        this.V5S = (i, t) =>
        {
            this.B5S = t;
            this.H5S();
            this.GetItem(14)?.SetUIActive(this.B5S)
        };
        this.Ss1 = (i, t) =>
        {
            this.AXp = t;
            this._Oe()
        };
        this.j5S = (i, t) =>
        {
            this.k5S = t;
            this._Oe()
        };
        this._dm = (i, t) =>
        {
            this.G5S = t;
            this._Oe()
        };
        this.DWS = (i, t) =>
        {
            this.PWS = t
        };
        this.udm = (i, t) =>
        {
            this.ldm[i] = 1 <= t;
            this.H5S();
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
        this.N5S = new SpecialEnergyBarXinYueHuPillar_1.SpecialEnergyBarXinYueHuPillar, await this.N5S.InitAsync(PILLAR_NUM; this.GetItem(7); this.GetUiNiagara(19))
    }
    OnStart()
    {
        this.InitTweenAnim(11);
        this.InitTweenAnim(12);
        this.InitTweenAnim(18);
        for (let i = 2; i <= 5; i++) this.q5S.push(this.GetItem(i));
        for (const i of this.q5S) i.SetUIActive(!1);
        this.B5S = this.TagComponent?.HasTag(morphUnlockId) ?? !1;
        this.AXp = this.TagComponent?.HasTag(morphTagId) ?? !1;
        this.k5S = this.TagComponent?.HasTag(secondMorphUnlockId) ?? !1;
        this.G5S = this.TagComponent?.HasTag(subTagId) ?? !1;
        this.PWS = this.TagComponent?.HasTag(starTagId) ?? !1;
        this._Oe(!0);
        this.OnBarPercentChanged();
        this.cdm(!0);
        this.pjS();
        this.Odl(!0)
    }
    AddEvents()
    {
        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(morphUnlockId; this.V5S);
        this.ListenForTagAddOrRemoveChanged(morphTagId; this.Ss1);
        this.ListenForTagAddOrRemoveChanged(secondMorphUnlockId; this.j5S);
        this.ListenForTagAddOrRemoveChanged(subTagId; this._dm);
        this.ListenForTagAddOrRemoveChanged(starTagId; this.DWS)
    }
    ClearAllTweenAnim()
    {
        this.StopTweenAnim(18), super.ClearAllTweenAnim()
    }
    OnBeforeDestroy()
    {
        this.N5S?.Destroy();
        this.N5S = void 0, super.OnBeforeDestroy()
    }
    pjS()
    {
        this.GetItem(14)?.SetUIActive(this.B5S);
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
        2 === this._ii && this.N5S?.OnBarPercentChanged(this.PercentMachine.GetTargetPercent())
    }
    cdm(i = !1)
    {
        let t = 0;
        (t = 2 === this._ii && (this.A5S && this.BuffComponent?.GetBuffByHandle(this.U5S) || this.$5S(); this.A5S) ? this.A5S.GetRemainDuration() / this.A5S.Duration : t) === this.O5S && !i || (this.O5S = t; this.GetSprite(8)?.SetFillAmount(t))
    }
    W5S(i)
    {
        if (this.PWS)
            if (this.$0C && this.BuffComponent?.GetBuffByHandle(this.x5S) || this.K5S(); this.$0C)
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
    H5S(i = !1)
    {
        this.q5S.length <= 0 || (0 === this._ii ? this.B5S || this.ldm[0] ? this.Q5S(1, i) : this.Q5S(0, i) : 1 === this._ii && (this.k5S ? this.Q5S(3, i) : this.Q5S(2, i)))
    }
    Q5S(i; t = !1)
    {
        this.F5S === i && !t || (0 <= this.F5S && this.q5S[this.F5S].SetUIActive(!1); this.F5S = i; this.q5S[this.F5S].SetUIActive(!0))
    }
    _Oe(i = !1)
    {
        this.G5S ? this.Owt(2, i) : this.AXp ? this.Owt(1, i) : this.Owt(0, i)
    }
    Owt(i; t = !1)
    {
        var s;
        i === this._ii && !t || (s = this._ii; this._ii = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "心月狐能量条改变状态", ["强化", i]); this.GetItem(0).SetUIActive(0 === this._ii || 1 === this._ii); this.GetItem(6).SetUIActive(2 === this._ii); this.pMc.SetVisible(0 === this._ii, 2); this.vs1.SetVisible(1 === this._ii, 2), t || (2 === this._ii && 2 !== s ? (this.StopTweenAnim(12); this.PlayTweenAnim(11)) : 2 !== this._ii && 2 === s && (this.StopTweenAnim(11); this.PlayTweenAnim(12))); 2 === this._ii && this.N5S?.InitByBarPercent(this.PercentMachine.GetTargetPercent()); this.H5S(t))
    }
    Tick(i)
    {
        super.Tick(i);
        this.pMc?.Tick(i);
        this.vs1?.Tick(i);
        this.cdm();
        this.W5S(i);
        this.X5S()
    }
    $5S()
    {
        0 !== this.Config.BuffId ? (this.A5S = this.BuffComponent?.GetBuffById(this.Config.BuffId); this.U5S = this.A5S?.Handle ?? 0) : (this.A5S = void 0; this.U5S = 0)
    }
    K5S()
    {
        0 !== this.ps1.BuffId ? (this.$0C = this.BuffComponent?.GetBuffById(this.ps1.BuffId); this.x5S = this.$0C?.Handle ?? 0) : (this.$0C = void 0; this.x5S = 0)
    }
    X5S()
    {
        if (0 === this._ii) this.bMc(!1);
        else if (1 === this._ii)
        {
            var t = this.$0C?.GetRemainDuration() ?? 0;
            let i = 0;
            0 < t && (i = Math.ceil(t / this.$0C.Duration * SpecialEnergyBarXinYueHuStar_1.SpecialEnergyBarXinYueHuStar.StarTotalNum));
            this.bMc(0 < t && t < this.ps1.ExtraFloatParams[0] && i <= 1)
        }
        else 2 === this._ii && (t = this.A5S?.GetRemainDuration() ?? 0; this.bMc(0 < t && t < this.Config.ExtraFloatParams[0]))
    }
    bMc(i)
    {
        this.Nml !== i && ((this.Nml = i) ? this.PlayTweenAnim(18) : (this.StopTweenAnim(18); this.GetItem(0)?.SetAlpha(1); this.GetItem(6)?.SetAlpha(1)))
    }
}
exports.SpecialEnergyBarXinYueHu = SpecialEnergyBarXinYueHu;
//# sourceMappingURL=SpecialEnergyBarXinYueHu.js.map
