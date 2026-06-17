"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HeadIconEnergyBarRuibeika = void 0;
const UE = require("ue");
LguiUtil_1 = require("../../../Util/LguiUtil");
SpecialEnergyBarRuibeika_1 = require("../SpecialEnergy/Role/SpecialEnergyBarRuibeika");
HeadIconEnergyBarBase_1 = require("./HeadIconEnergyBarBase");
class HeadIconEnergyBarRuibeika extends HeadIconEnergyBarBase_1.HeadIconEnergyBarBase
{

    constructor()
    {

        super(...arguments);
        this._ii = 0;
        this.DP_ = !1;
        this.zs0 = []
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.Cr0(this.zs0, 1, 0), await super.OnBeforeStartAsync()
    }
    Cr0(t, e, i)
    {

        var r = this.GetItem(e);
        s = this.GetItem(i);
        e = this.Config.GetParamsAt(0);
        a = null !== e ? e : 9;
        for (let e = 0; e < a; e++)
        {

            var n = 0 === e ? r.GetOwner() : LguiUtil_1.LguiUtil.DuplicateActor(r.GetOwner(), s);
            h = new SpecialEnergyBarRuibeika_1.SpecialEnergyBarRuibeikaDot;
            h.SkipDestroyActor = !0;
            h.Index = e, h.CreateByActorAsync(n), t.push(h)
        }
    }
    OnStart()
    {

        super.OnStart();
        for (let e = 3; e <= 6;
            ++e) this.InitTweenAnim(e);
        var e = i => (e, t) =>
        {

            t && this.Owt(i)
        };
        this.ListenForTagAddOrRemoveChanged(-729811300, e(0));
        this.ListenForTagAddOrRemoveChanged(-1803752494, e(1));
        this.Owt(this.v10(), !0)
    }
    OnBeforeShow()
    {

        this._ii = this.v10(), super.OnBeforeShow();
        this.Gdl(!0, !0)
    }
    v10()
    {

        return this.TagComponent?.HasTag(-1803752494) ? 1 : 0
    }
    y10()
    {

        return 0 === this._ii ? 4 : 3
    }
    S10()
    {

        var e = this.y10();
        this.StopTweenAnim(4 === e ? 3 : 4);
        this.PlayTweenAnim(e)
    }
    Owt(e; t = !1)
    {

        this._ii === e && !t || (this._ii = e; this.Gdl(!0, !0))
    }
    OnBarPercentChanged()
    {

        this.Gdl()
    }
    Gdl(t = !1; e = !1)
    {

        var i = this.PercentMachine.GetCurPercent();
        r = 1 <= i;
        s = this.zs0;
        a = .5 / s.length;
        n = r ? s.length : Math.floor(i * s.length);
        for (let e = 0; e < s.length;
            ++e)
        {

            var h = 0 === e ? a < i : e < n;
            s[e].SetVisible(h; 0 === this._ii, t)
        }
        this.GetItem(2)?.SetUIActive(r), (e || r && !this.DP_) && this.S10();
        this.DP_ = r
    }
}
exports.HeadIconEnergyBarRuibeika = HeadIconEnergyBarRuibeika;
//# sourceMappingURL=HeadIconEnergyBarRuibeika.js.map
