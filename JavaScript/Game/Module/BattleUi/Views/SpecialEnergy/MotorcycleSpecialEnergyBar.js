"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleSpecialEnergyBar = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SpecialEnergyBarMotorcycle_1 = require("./Motorcycle/SpecialEnergyBarMotorcycle");
class MotorcycleSpecialEnergyBar {
    constructor() {
        this.sit = void 0, this.EntityId = 0, this.kBf = void 0, this.rtf = void 0, this.qBf = void 0, this.OBf = void 0, this.GBf = () => {
            this.FBf()
        }, this.NBf = (t, e) => {
            var i = this.IsEnable();
            e ? this.VBf() : this.HBf(), i !== this.IsEnable() && this.OBf?.()
        }
    }
    Init(t, e) {
        this.sit = t, this.OBf = e, this.FBf()
    }
    IsEnable() {
        return void 0 !== this.kBf
    }
    Destroy() {
        this.jBf(), this.HBf(), this.rtf = void 0
    }
    Tick(t) {
        this.kBf?.Tick(t)
    }
    AddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.GBf)
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.GBf)
    }
    FBf() {
        var t = this.IsEnable();
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving ? (this.rtf = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.MotorcycleEntityHandle, this.$Bf(this.rtf.Entity)) : (this.jBf(), this.HBf(), this.rtf = void 0), t !== this.IsEnable() && this.OBf?.()
    }
    $Bf(t) {
        t = t.GetComponent(217);
        this.qBf = t.ListenForTagAddOrRemove(923901365, this.NBf), t.HasTag(923901365) && this.VBf()
    }
    jBf() {
        this.qBf?.EndTask(), this.qBf = void 0
    }
    VBf() {
        this.kBf && this.HBf(), this.WBf(this.rtf)
    }
    async WBf(t) {
        this.EntityId = t.Id;
        var e = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(101);
        e && (this.kBf = new SpecialEnergyBarMotorcycle_1.SpecialEnergyBarMotorcycle, this.kBf.InitMotorcycleData(t, e), await this.kBf.InitByPathAsync(this.sit, e.PrefabPath))
    }
    HBf() {
        this.kBf && (this.kBf.Destroy(), this.kBf = void 0)
    }
}
exports.MotorcycleSpecialEnergyBar = MotorcycleSpecialEnergyBar;
//# sourceMappingURL=MotorcycleSpecialEnergyBar.js.map