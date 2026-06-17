"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialEnergyBarLuosela = exports.SpecialEnergyBarLuoselaSlot = exports.SpecialEnergyBarLuoselaSlotItem = exports.SpecialEnergyBarLuoselaPoint = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
BattleUiTweenAnimPlayer_1 = require("../../BattleUiTweenAnimPlayer");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
SpecialEnergyBarSlotItem_1 = require("../SpecialEnergyBarSlotItem");
class SpecialEnergyBarLuoselaPoint extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Eah = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer;
        this.Lrt = !1;
        this.wip = !1
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    OnStart()
    {

        super.OnStart();
        this.Eah.InitTweenAnim(2; this.GetItem(2))
    }
    SetVisible(t)
    {

        this.Lrt !== t && (this.Lrt = t; this.SetActive(t), t) && (this.Eah.PlayTweenAnim(2); this.GetItem(0).SetUIActive(!this.wip); this.GetItem(1).SetUIActive(this.wip))
    }
    SetUlt(t)
    {

        this.wip = t;
        this.GetItem(0).SetUIActive(!t);
        this.GetItem(1).SetUIActive(t)
    }
}
exports.SpecialEnergyBarLuoselaPoint = SpecialEnergyBarLuoselaPoint;
class SpecialEnergyBarLuoselaSlotItem extends SpecialEnergyBarSlotItem_1.SpecialEnergyBarSlotItem
{

    constructor()
    {

        super(...arguments);
        this.wip = !1
    }
    GetUiNiagara(t)
    {

        return 3 === t && this.wip && (t = 9);
        super.GetUiNiagara(t)
    }
    OnRegisterComponent()
    {

        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([9, UE.UINiagara])
    }
    SetSlotItemUlt(t, e)
    {

        this.wip = t;
        1 === this.State ? (super.GetUiNiagara(3).SetUIActive(!t && e); super.GetUiNiagara(9).SetUIActive(t && e)) : (super.GetUiNiagara(3).SetUIActive(!1); super.GetUiNiagara(9).SetUIActive(!1))
    }
}
exports.SpecialEnergyBarLuoselaSlotItem = SpecialEnergyBarLuoselaSlotItem;
class SpecialEnergyBarLuoselaSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{

    constructor()
    {

        super(...arguments);
        this.wip = !1;
        this.mEn = 0
    }
    OnStart()
    {

        super.OnStart();
        for (const t of this.SlotItemList) t.SetFullEffectPercent(1)
    }
    async InitSlotItem(t)
    {

        var e = new SpecialEnergyBarLuoselaSlotItem;
        await e.CreateThenShowByActorAsync(t.GetOwner());
        this.SlotItemList.push(e)
    }
    SwitchPointColor(t)
    {

        var e = UE.Color.FromHex(this.Config?.PointColorList[t ? 1 : 0] ?? "ffffff");
        s = UE.LinearColor.FromSRGBColor(e);
        for (const i of this.SlotItemList) i.SetPointColor(e);
        i.SetBarColor(e);
        i.SetFullEffectColor(s)
    }
    SwitchKeyItem(t)
    {

        t && (this.Config = t; this.KeyItem?.SetConfig(t); this.KeyItem?.SwitchToKeyInfoList(this.Config.KeyInfoList))
    }
    SetSlotUlt(e)
    {

        if (this.wip !== e)
        {

            this.wip = e;
            for (let t = 0; t < this.SlotItemList.length; t++) this.SlotItemList[t].SetSlotItemUlt(e, t <= this.mEn);
            this.RefreshBarPercent()
        }
    }
    SetSlotPoint(t)
    {

        this.mEn = t
    }
}
exports.SpecialEnergyBarLuoselaSlot = SpecialEnergyBarLuoselaSlot;
const BTN_CONFIG = 110902;
class SpecialEnergyBarLuosela extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{

    constructor()
    {

        super(...arguments);
        this.$Hf = void 0;
        this.Pip = [];
        this.Aip = [];
        this.wZt = [];
        this._ii = 0;
        this.UPi = (t, e) =>
        {

            this.Owt(e ? 1 : 0)
        };
        this.OAl = 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [];
        for (let t = 0; t < 12;
            ++t) this.ComponentRegisterInfos.push([t, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {

        var e = [];
        e.push(this.YiC());
        for (let t = 4; t <= 6;
            ++t)
        {

            var s = new SpecialEnergyBarLuoselaPoint;
            this.Aip.push(s);
            s.SkipDestroyActor = !0, e.push(s.CreateByActorAsync(this.GetItem(t).GetOwner()))
        }
        for (let t = 1; t <= 3;
            ++t) this.Pip.push(this.GetItem(t));
        await Promise.all(e)
    }
    async YiC()
    {

        this.$Hf = new SpecialEnergyBarLuoselaSlot;
        this.$Hf.InitData(this.RoleData; this.Config);
        this.$Hf.ForceHideBottomLine = !0, await this.$Hf.InitByActorAsync(this.GetItem(0).GetOwner())
    }
    AddEvents()
    {

        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(293749884; this.UPi)
    }
    OnStart()
    {

        super.OnStart();
        this.wZt.push(this.Config);
        this.wZt.push(ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(BTN_CONFIG));
        for (let t = 7; t <= 11;
            ++t) this.InitTweenAnim(t);
        var t = this.TagComponent?.HasTag(293749884);
        this.Owt(t ? 1 : 0)
    }
    Owt(e)
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "洛瑟菈能量条 状态改变", ["", e]);
        this.Aip.forEach(t =>
        {

            t.SetUlt(1 === e)
        });
        0 === e ? this.$Hf?.SwitchKeyItem(this.wZt[0]) : this.$Hf?.SwitchKeyItem(this.wZt[1]);
        this.$Hf?.SetSlotUlt(1 === e);
        this.$Hf?.SwitchPointColor(!1);
        this._ii = e;
        this.OnBarPercentChanged()
    }
    OnBarPercentChanged()
    {

        let e = 0;
        0 === this._ii ? 1 <= this.PercentMachine.GetCurPercent() && (e = 1) : e = 2;
        for (let t = 0; t < this.Pip.length; t++) this.Pip[t].SetUIActive(e === t);
        let s = -1;
        1 <= this.PercentMachine.GetCurPercent() ? s = 2 : .66 < this.PercentMachine.GetCurPercent() ? s = 1 : .33 < this.PercentMachine.GetCurPercent() && (s = 0);
        for (let t = 0; t < this.Aip.length; t++) this.Aip[t].SetVisible(t <= s);
        this.$Hf?.SetSlotPoint(s);
        var t = Math.max(s, 0);
        1 < Math.abs(this.OAl - t) ? this.PlayTweenAnim(11) : this.OAl < s ? this.PlayTweenAnim(t + 7) : this.OAl > s && (-1 === s ? this.PlayTweenAnim(10) : this.PlayTweenAnim(t + 7));
        this.OAl = s
    }
    Tick(t)
    {

        super.Tick(t);
        this.$Hf?.Tick(t)
    }
    OnBeforeDestroy()
    {

        this.Pip.length = 0;
        this.Aip.length = 0;
        this.wZt.length = 0, super.OnBeforeDestroy()
    }
}
exports.SpecialEnergyBarLuosela = SpecialEnergyBarLuosela;
//# sourceMappingURL=SpecialEnergyBarLuosela.js.map
