"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialEnergyBarMoNing = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../../Manager/ModelManager");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarMoNingSlot_1 = require("./SpecialEnergyBarMoNingSlot");
DOMAIN_CONFIG = 120901;
class SpecialEnergyBarMoNing extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{

    constructor()
    {

        super(...arguments);
        this.Ltg = void 0;
        this.wtg = void 0;
        this._ii = 0;
        this.rdt = -1;
        this.UWi = (t, i) =>
        {

            this.Owt(i ? 1 : 0, !1)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [];
        for (let t = 0; t < 12;
            ++t) this.ComponentRegisterInfos.push([t, UE.UIItem])
    }
    AddEvents()
    {

        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(527772422; this.UWi)
    }
    async OnBeforeStartAsync()
    {

        var t = [];
        t.push(this.InitBarItem1()), t.push(this.InitBarItem2()), await Promise.all(t)
    }
    async InitBarItem1()
    {

        this.Ltg = new SpecialEnergyBarMoNingSlot_1.SpecialEnergyBarMoNingSlot;
        this.Ltg.InitData(this.RoleData; this.Config);
        this.Ltg.ForceHideBottomLine = !0, await this.Ltg.InitByActorAsync(this.GetItem(0).GetOwner())
    }
    async InitBarItem2()
    {

        this.wtg = new SpecialEnergyBarMoNingSlot_1.SpecialEnergyBarMoNingSlot;
        var t = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(DOMAIN_CONFIG);
        this.wtg.InitData(this.RoleData, t);
        this.wtg.ForceHideBottomLine = !0, await this.wtg.InitByActorAsync(this.GetItem(11).GetOwner())
    }
    OnStart()
    {

        this.InitTweenAnim(5);
        this.InitTweenAnim(8);
        this.InitTweenAnim(10);
        this.InitTweenAnim(9);
        this.InitTweenAnim(6);
        this.InitTweenAnim(7);
        this._Oe(!0);
        this.OnBarPercentChanged()
    }
    ClearAllTweenAnim()
    {

        this.TweenAnimPlayer?.Clear(!0), super.ClearAllTweenAnim()
    }
    OnBarPercentChanged()
    {

        var t = this.PercentMachine.GetCurPercent();
        i = 1 <= this.rdt && t < 1;
        s = this.rdt < 1 && 1 <= t;
        let e = 0;
        t <= MathUtils_1.MathUtils.SmallNumber ? e = -1 : t >= 1 - MathUtils_1.MathUtils.SmallNumber && (e = 1);
        1 === this._ii ? i ? this.PlayTweenAnim(8) : s && this.PlayTweenAnim(7) : (1 !== e && this.GetItem(3).SetUIActive(!0); this.GetItem(4).SetUIActive(1 === e), s && this.PlayTweenAnim(5));
        this.rdt = t
    }
    _Oe(t = !1)
    {

        this.TagComponent?.HasTag(527772422) ? this.Owt(1, t) : this.Owt(0, t)
    }
    Owt(t; i = !1)
    {

        if (t !== this._ii || i)
        {

            switch (this._ii = t; this.rdt = -1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "莫宁能量条改变状态", ["", t]); this._ii)
            {

                case 0:
                    this.GetItem(1)?.SetUIActive(!1);
                    this.GetItem(2)?.SetUIActive(!0);
                    this.PlayTweenAnim(9);
                    break;
                case 1:
                    this.GetItem(1)?.SetUIActive(!0);
                    this.GetItem(2)?.SetUIActive(!1);
                    this.PlayTweenAnim(6)
            }
            this.GetItem(0).SetUIActive(0 === t);
            this.GetItem(11).SetUIActive(1 === t)
        }
    }
    Tick(t)
    {

        super.Tick(t);
        this.Ltg?.Tick(t);
        this.wtg?.Tick(t)
    }
}
exports.SpecialEnergyBarMoNing = SpecialEnergyBarMoNing;
//# sourceMappingURL=SpecialEnergyBarMoNing.js.map
