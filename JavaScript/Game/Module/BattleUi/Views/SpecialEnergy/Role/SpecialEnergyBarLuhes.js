"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialEnergyBarLuhes = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../../Manager/ModelManager");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarLuhesSlot_1 = require("./SpecialEnergyBarLuhesSlot");
ADV_BAR_ID = 151002;
class SpecialEnergyBarLuhes extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{

    constructor()
    {

        super(...arguments);
        this.$Hf = void 0;
        this._ii = 0;
        this.wZt = [];
        this.UPi = (t, e) =>
        {

            this._Oe()
        };
        this.IOg = t =>
        {

            this.TOg(t)
        };
        this.bOg = !1
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [];
        for (let t = 0; t < 9;
            ++t) this.ComponentRegisterInfos.push([t, UE.UIItem])
    }
    OnInitData()
    {

        super.OnInitData();
        this.wZt.push(this.Config);
        this.wZt.push(ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(ADV_BAR_ID))
    }
    AddEvents()
    {

        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(2130310167; this.UPi);
        this.ListenForTagCountChanged(1524936646; this.IOg)
    }
    async OnBeforeStartAsync()
    {

        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem()
    {

        this.$Hf = new SpecialEnergyBarLuhesSlot_1.SpecialEnergyBarLuhesSlot;
        this.$Hf.InitData(this.RoleData; this.Config);
        this.$Hf.ForceHideBottomLine = !0, await this.$Hf.InitByActorAsync(this.GetItem(0).GetOwner())
    }
    OnStart()
    {

        this.InitTweenAnim(5);
        this.InitTweenAnim(6);
        this.InitTweenAnim(7);
        this.InitTweenAnim(8)
    }
    OnBeforeShow()
    {

        this.bOg = !1;
        this._Oe();
        this.TOg(this.TagComponent?.GetTagCount(1524936646) ?? 0, !0)
    }
    ClearAllTweenAnim()
    {

        this.TweenAnimPlayer?.Clear(!0), super.ClearAllTweenAnim()
    }
    sZf()
    {

        0 === this._ii ? (this.$Hf?.SwitchKeyItem(this.wZt[0]); this.$Hf?.SetBarState(!1)) : (this.$Hf?.SwitchKeyItem(this.wZt[1]); this.$Hf?.SetBarState(!0))
    }
    _Oe()
    {

        this._ii = this.TagComponent.HasTag(2130310167) ? 1 : 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "陆赫斯能量条改变状态", ["new";
this._ii]);
        this.sZf()
    }
    TOg(t; e = !1)
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "陆赫斯能量条豆变更", ["", t]);
        0 === t ? (this.bOg = !1; this.TweenAnimPlayer?.PlayTweenAnim(e ? 5 : 6)) : 1 === t ? (this.bOg = !1; this.TweenAnimPlayer?.PlayTweenAnim(7)) : this.bOg || (this.bOg = !0; this.TweenAnimPlayer?.PlayTweenAnim(8))
    }
    Tick(t)
    {

        super.Tick(t);
        this.$Hf?.Tick(t)
    }
}
exports.SpecialEnergyBarLuhes = SpecialEnergyBarLuhes;
//# sourceMappingURL=SpecialEnergyBarLuhes.js.map
