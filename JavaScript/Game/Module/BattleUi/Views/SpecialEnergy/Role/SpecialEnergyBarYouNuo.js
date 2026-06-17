"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialEnergyBarYouNuo = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarYouNuoSlot_1 = require("./SpecialEnergyBarYouNuoSlot");
EFFECT_BASE_PERCENT = 18 / 41;
quarterMoonTag = 543551426;
newMoonTag = -2010155753;
normalSkillEnableTag = 1155792662;
class SpecialEnergyBarYouNuo extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{

    constructor()
    {

        super(...arguments);
        this.Rdt = void 0;
        this.DP_ = !1;
        this.Ebd = !1;
        this.Ibd = !1;
        this.FAd = !1;
        this.ac = 0;
        this.Tbd = -1;
        this.bbd = (t, s) =>
        {

            this.Ebd = s;
            this._Oe()
        };
        this.Rbd = (t, s) =>
        {

            this.Ibd = s;
            this._Oe()
        };
        this.NAd = (t, s) =>
        {

            this.FAd = s;
            this.Rdt.SetKeyItemEnable(0; this.FAd, !0)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UINiagara], [10, UE.UINiagara]]
    }
    async OnBeforeStartAsync()
    {

        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem()
    {

        this.Rdt = new SpecialEnergyBarYouNuoSlot_1.SpecialEnergyBarYouNuoSlot;
        this.Rdt.ForceHideBottomLine = !0;
        this.Rdt.ForceEffectBasePercent = EFFECT_BASE_PERCENT;
        this.Rdt.InitData(this.RoleData; this.Config, !0), await this.Rdt.InitByActorAsync(this.GetItem(0).GetOwner())
    }
    OnStart()
    {

        this.InitTweenAnim(5);
        this.InitTweenAnim(6);
        this.InitTweenAnim(7);
        this.InitTweenAnim(8);
        this.Ebd = this.TagComponent?.HasTag(quarterMoonTag) ?? !1;
        this.Ibd = this.TagComponent?.HasTag(newMoonTag) ?? !1;
        this.FAd = this.TagComponent?.HasTag(normalSkillEnableTag) ?? !1;
        this.Gdl(!0);
        this.Rdt.SetKeyItemEnable(0; this.FAd, !0)
    }
    AddEvents()
    {

        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(quarterMoonTag; this.bbd);
        this.ListenForTagAddOrRemoveChanged(newMoonTag; this.Rbd);
        this.ListenForTagAddOrRemoveChanged(normalSkillEnableTag; this.NAd)
    }
    OnBarPercentChanged()
    {

        this.Gdl()
    }
    OnKeyEnableChanged()
    {

        this.Gdl()
    }
    Gdl(t = !1)
    {

        var s = this.PercentMachine.GetCurPercent();
        this.DP_ = 1 <= s;
        this.$2d(s);
        this._Oe(t)
    }
    $2d(t)
    {

        3 === this.ac && (this.GetUiNiagara(9).SetNiagaraVarFloat("Dissolve", Math.min(2 * t, 1)); this.GetUiNiagara(10).SetNiagaraVarFloat("Dissolve", Math.max(2 * t - 1, 0)))
    }
    _Oe(t = !1)
    {

        let e = 0;
        if (this.Ebd ? e = 2 : this.Ibd ? e = 3 : this.DP_ && (e = 1); this.ac !== e || t)
        {

            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "尤诺能量条状态改变", ["[1满,2弦月,3新月]", e]);
            this.ac = e, 0 <= this.Tbd && (this.StopTweenAnim(this.Tbd); this.Tbd = -1);
            let t = 1.1;
            s = 0;
            i = 0;
            switch (this.ac)
            {

                case 0:
                    this.Tbd = 8;
                    break;
                case 1:
                    this.Tbd = 5;
                    break;
                case 2:
                    s = 1;
                    i = 1;
                    this.Tbd = 6;
                    break;
                case 3:
                    s = 2;
                    i = 2;
                    this.Tbd = 7;
                    t = 0;
                    this.$2d(this.PercentMachine.GetCurPercent())
            }
            0 <= this.Tbd && this.PlayTweenAnim(this.Tbd);
            this.Rdt && (this.Rdt.SetKeyItemType(s); this.Rdt.SetFullEffectPercent(t); this.Rdt.SetBarColor(i))
        }
    }
    Tick(t)
    {

        super.Tick(t);
        this.Rdt?.Tick(t)
    }
}
exports.SpecialEnergyBarYouNuo = SpecialEnergyBarYouNuo;
//# sourceMappingURL=SpecialEnergyBarYouNuo.js.map
