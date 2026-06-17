"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialEnergyBarSuizhe = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarSuizhe extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{

    constructor()
    {

        super(...arguments);
        this.L0C = void 0;
        this.b0C = void 0;
        this.UPi = (t, e) =>
        {

            this.Owt(e ? 1 : 0)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [];
        for (let t = 0; t < 4;
            ++t) this.ComponentRegisterInfos.push([t, UE.UIItem])
    }
    AddEvents()
    {

        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(1790408286; this.UPi)
    }
    async OnBeforeStartAsync()
    {

        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem()
    {

        this.L0C = new SpecialEnergyBarSlot_1.SpecialEnergyBarSlot;
        this.L0C.InitData(this.RoleData; this.Config);
        this.L0C.ForceHideBottomLine = !0, await this.L0C.InitByActorAsync(this.GetItem(2).GetOwner());
        this.b0C = new SpecialEnergyBarSlot_1.SpecialEnergyBarSlot;
        this.b0C.InitData(this.RoleData; this.Config);
        this.b0C.ForceHideBottomLine = !0, await this.b0C.InitByActorAsync(this.GetItem(3).GetOwner())
    }
    OnStart()
    {

        var t = this.TagComponent.HasTag(1790408286) ? 1 : 0;
        this.Owt(t)
    }
    Owt(t)
    {

        this.GetItem(1).SetUIActive(1 === t);
        this.L0C.SetUiActive(0 === t);
        this.b0C.SetUiActive(1 === t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "燧者能量条 改变状态", ["new", t])
    }
    Tick(t)
    {

        super.Tick(t);
        this.L0C?.Tick(t);
        this.b0C?.Tick(t)
    }
}
exports.SpecialEnergyBarSuizhe = SpecialEnergyBarSuizhe;
//# sourceMappingURL=SpecialEnergyBarSuizhe.js.map
