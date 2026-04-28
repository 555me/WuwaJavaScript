"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarSuizhe = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase"),
    SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
class SpecialEnergyBarSuizhe extends SpecialEnergyBarBase_1.SpecialEnergyBarBase {
    constructor() {
        super(...arguments), this.tgC = void 0, this.igC = void 0, this.UPi = (t, e) => {
            this.Owt(e ? 1 : 0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [];
        for (let t = 0; t < 4; ++t) this.ComponentRegisterInfos.push([t, UE.UIItem])
    }
    AddEvents() {
        super.AddEvents(), this.ListenForTagAddOrRemoveChanged(1790408286, this.UPi)
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem() {
        this.tgC = new SpecialEnergyBarSlot_1.SpecialEnergyBarSlot, this.tgC.InitData(this.RoleData, this.Config), this.tgC.ForceHideBottomLine = !0, await this.tgC.InitByActorAsync(this.GetItem(2).GetOwner()), this.igC = new SpecialEnergyBarSlot_1.SpecialEnergyBarSlot, this.igC.InitData(this.RoleData, this.Config), this.igC.ForceHideBottomLine = !0, await this.igC.InitByActorAsync(this.GetItem(3).GetOwner())
    }
    OnStart() {
        var t = this.TagComponent.HasTag(1790408286) ? 1 : 0;
        this.Owt(t)
    }
    Owt(t) {
        this.GetItem(1).SetUIActive(1 === t), this.tgC.SetUiActive(0 === t), this.igC.SetUiActive(1 === t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "燧者能量条 改变状态", ["new", t])
    }
    Tick(t) {
        super.Tick(t), this.tgC?.Tick(t), this.igC?.Tick(t)
    }
}
exports.SpecialEnergyBarSuizhe = SpecialEnergyBarSuizhe;
//# sourceMappingURL=SpecialEnergyBarSuizhe.js.map