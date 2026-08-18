"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarJingRan = void 0;
const UE = require("ue");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CharacterAttributeTypes_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarJingRanSlot_1 = require("./SpecialEnergyBarJingRanSlot");
StateYinTagId = 1663071424;
StateYangTagId = -1276431219;
StateStrengthTagId = 1431656346;
FISH_ENERGY_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1;
FISH_ENERGY_MAX_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1Max;
YANG_CONFIG_ID = 121201;
YIN_CONFIG_ID = 121202;
MAX_FISH_NUM = 3;
FISH_ROT_SPEED = 360;
class SpecialEnergyBarJingRanFishPanel extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    SetFishState(t, i)
    {
        this.GetItem(0)?.SetUIActive(1 === t);
        this.GetItem(1)?.SetUIActive(0 === t);
        this.GetItem(2)?.SetUIActive(0 !== i && 0 === t);
        this.GetItem(5)?.SetUIActive(0 !== i && 1 === t);
        this.GetItem(3)?.SetUIActive(2 === i && 0 === t);
        this.GetItem(4)?.SetUIActive(2 === i && 1 === t)
    }
}
class SpecialEnergyBarJingRan extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{
    constructor()
    {
        super(...arguments);
        this.uJv = void 0;
        this.cJv = void 0;
        this._ii = 2;
        this.dJv = void 0;
        this.mJv = void 0;
        this.gJv = [];
        this.ufC = new UE.Rotator(0, 0, 0);
        this.fJv = 0;
        this.CJv = 0;
        this.Xuy = !1;
        this.Yuy = !1;
        this.Wfy = !1;
        this.Kfy = !1;
        this.bst = void 0;
        this.p2a = 0;
        this.Nml = !1;
        this.Vpy = !1;
        this.Hpy = (t, i) =>
        {
            this.Kfy = !0;
            this.dJv?.MarkStateChange();
            this.mJv?.MarkStateChange()
        };
        this.jpy = (t, i) =>
        {
            this.Vpy = i;
            this.dJv?.SetStrengthState(i);
            this.mJv?.SetStrengthState(i)
        };
        this.yJv = (t, i, s) =>
        {
            this.SJv()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UINiagara], [8, UE.UINiagara], [9, UE.UINiagara], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UINiagara], [14, UE.UINiagara], [15, UE.UINiagara], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIItem], [21, UE.UIItem], [22, UE.UIItem]]
    }
    OnInitData()
    {
        this.uJv = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(YANG_CONFIG_ID);
        this.cJv = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(YIN_CONFIG_ID)
    }
    AddEvents()
    {
        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(StateYinTagId; this.Hpy);
        this.ListenForTagAddOrRemoveChanged(StateYangTagId; this.Hpy);
        this.ListenForAttributeChanged(FISH_ENERGY_ATTR_ID; this.yJv);
        this.ListenForAttributeChanged(FISH_ENERGY_MAX_ATTR_ID; this.yJv);
        this.ListenForTagAddOrRemoveChanged(StateStrengthTagId; this.jpy)
    }
    async OnBeforeStartAsync()
    {
        var t = [];
        t.push(this.InitBarItem()), t.push(this.InitFishItem(0; this.GetItem(4))), t.push(this.InitFishItem(1; this.GetItem(6))), t.push(this.InitFishItem(2; this.GetItem(5))), await Promise.all(t)
    }
    async InitBarItem()
    {
        this.dJv = new SpecialEnergyBarJingRanSlot_1.SpecialEnergyBarJingRanSlot;
        this.dJv.InitData(this.RoleData; this.uJv);
        this.dJv.ForceHideBottomLine = !0, await this.dJv.InitByActorAsync(this.GetItem(1).GetOwner());
        this.mJv = new SpecialEnergyBarJingRanSlot_1.SpecialEnergyBarJingRanSlot;
        this.mJv.InitData(this.RoleData; this.cJv);
        this.mJv.ForceHideBottomLine = !0, await this.mJv.InitByActorAsync(this.GetItem(3).GetOwner())
    }
    async InitFishItem(t, i)
    {
        var s = new SpecialEnergyBarJingRanFishPanel;
        await s.CreateThenShowByActorAsync(i.GetOwner());
        this.gJv[t] = s
    }
    OnStart()
    {
        this.InitTweenAnim(22);
        this._Oe();
        this.OnBarPercentChanged();
        this.GetItem(16)?.SetUIActive(!0);
        this.GetItem(18)?.SetUIActive(!0);
        this.zuy();
        this.Juy(!0);
        var t = this.TagComponent?.HasTag(StateStrengthTagId) ?? !1;
        this.jpy(StateStrengthTagId, t)
    }
    Tick(t)
    {
        super.Tick(t), (this.Wfy || this.Kfy) && this._Oe();
        this.dJv?.Tick(t);
        this.mJv?.Tick(t);
        this.MJv(t);
        this.Vpy && (this.tst(); this.bst) ? this.bMc(this.bst.GetRemainDuration() < this.Config.ExtraFloatParams[2]) : this.bMc(!1)
    }
    OnAttributeChanged()
    {
        this.zuy()
    }
    OnMaxAttributeChanged()
    {
        this.zuy()
    }
    zuy()
    {
        var t = 0 < this.AttributeComponent.GetCurrentValue(this.AttributeId);
        t !== this.Xuy && (this.Xuy = t; this.GetItem(19)?.SetUIActive(t); this.GetItem(17)?.SetUIActive(t); this.Juy())
    }
    Qfy()
    {
        switch (this._ii)
        {
            case 1:
                return this.dJv?.IsPlayingConsumeAnim() ?? !1;
            case 0:
                return this.mJv?.IsPlayingConsumeAnim() ?? !1;
            default:
                return !1
        }
    }
    _Oe()
    {
        this.Qfy() ? this.Wfy = !0 : (this.TagComponent?.HasTag(StateYangTagId) ? this.Owt(1) : this.Owt(0); this.Kfy = !1; this.Wfy = !1)
    }
    Owt(t)
    {
        t !== this._ii && (this._ii = t; this.GetItem(0)?.SetUIActive(1 === t); this.GetItem(2)?.SetUIActive(0 === t); this.GetItem(12)?.SetUIActive(1 === t); this.GetItem(11)?.SetUIActive(0 === t); this.GetUiNiagara(13)?.SetUIActive(1 === t); this.GetUiNiagara(7)?.SetUIActive(0 === t); this.SJv())
    }
    SJv()
    {
        var s = this.AttributeComponent?.GetCurrentValue(FISH_ENERGY_ATTR_ID) ?? 0;
        h = this.AttributeComponent?.GetCurrentValue(FISH_ENERGY_MAX_ATTR_ID) ?? 0;
        if (0 !== h)
        {
            var e = h / MAX_FISH_NUM / 2;
            t = s / (h / MAX_FISH_NUM);
            i = this.fJv;
            a = (this.fJv = t; 0 === s || 0 === h);
            r = 0 < h && h === s;
            n = Math.floor(t) > Math.floor(i);
            this.Kty(n, a, r);
            for (let i = 0; i < MAX_FISH_NUM;
                ++i)
            {
                let t = 0;
                0 === h ? t = 0 : s === (2 * i + 1) * e ? t = 1 : s >= 2 * (i + 1) * e && (t = 2);
                this.EJv(i, t)
            }
            this.Qty(t, i);
            this.dJv?.SetKeyEnable(r);
            this.mJv?.SetKeyEnable(r);
            this.Juy()
        }
    }
    Juy(t = !1)
    {
        var i = this.Xuy;
        i === this.Yuy && !t || (this.GetItem(21)?.SetUIActive(this.Xuy); this.GetItem(20)?.SetUIActive(this.Xuy); this.Yuy = i)
    }
    Kty(t, i, s)
    {
        this.GetUiNiagara(8)?.SetUIActive(0 === this._ii && t);
        this.GetUiNiagara(9)?.SetUIActive(0 === this._ii && !i && s);
        this.GetUiNiagara(15)?.SetUIActive(1 === this._ii && t);
        this.GetUiNiagara(14)?.SetUIActive(1 === this._ii && !i && s)
    }
    Qty(t, i)
    {
        i < t ? this.CJv = this.CJv + 360 * (Math.floor(t) - Math.floor(i)) / MAX_FISH_NUM : 0 === t && (this.CJv = 0; this.ufC.Yaw = 0; this.GetItem(10).SetUIRelativeRotation(this.ufC))
    }
    EJv(t, i)
    {
        t < 0 || t >= MAX_FISH_NUM || (t = this.gJv[t]) && t.SetFishState(this._ii, i)
    }
    MJv(i)
    {
        if (!(this.CJv <= 0))
        {
            let t = i / TimeUtil_1.TimeUtil.InverseMillisecond * FISH_ROT_SPEED;
            t > this.CJv && (t = this.CJv);
            this.ufC.Yaw = (this.ufC.Yaw - t) % 360;
            this.CJv = this.CJv - t;
            this.GetItem(10).SetUIRelativeRotation(this.ufC)
        }
    }
    tst()
    {
        this.bst && this.BuffComponent?.GetBuffByHandle(this.p2a) || (this.Config?.BuffId ? (this.bst = this.BuffComponent?.GetBuffById(this.Config.BuffId); this.p2a = this.bst?.Handle ?? 0) : (this.bst = void 0; this.p2a = 0))
    }
    bMc(t)
    {
        this.Nml !== t && ((this.Nml = t) ? this.PlayTweenAnim(22) : (this.StopTweenAnim(22); this.GetItem(0).SetAlpha(1); this.GetItem(2).SetAlpha(1); this.GetItem(1).SetAlpha(1); this.GetItem(3).SetAlpha(1)))
    }
    ClearAllTweenAnim()
    {
        this.StopTweenAnim(22), super.ClearAllTweenAnim()
    }
}
exports.SpecialEnergyBarJingRan = SpecialEnergyBarJingRan;
//# sourceMappingURL=SpecialEnergyBarJingRan.js.map
