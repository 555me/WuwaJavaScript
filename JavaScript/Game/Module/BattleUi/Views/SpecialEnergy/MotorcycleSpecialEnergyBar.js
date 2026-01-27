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
        this.sit = void 0, this.EntityId = 0, this.TLf = void 0, this.CJm = void 0, this.bLf = void 0, this.RLf = void 0, this.LLf = () => {
            this.wLf()
        }, this.PLf = (t, e) => {
            var i = this.IsEnable();
            e ? this.ALf() : this.DLf(), i !== this.IsEnable() && this.RLf?.()
        }
    }
    Init(t, e) {
        this.sit = t, this.RLf = e, this.wLf()
    }
    IsEnable() {
        return void 0 !== this.TLf
    }
    Destroy() {
        this.ULf(), this.DLf(), this.CJm = void 0
    }
    Tick(t) {
        this.TLf?.Tick(t)
    }
    AddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.LLf)
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.LLf)
    }
    wLf() {
        var t = this.IsEnable();
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving ? (this.CJm = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.MotorcycleEntityHandle, this.xLf(this.CJm.Entity)) : (this.ULf(), this.DLf(), this.CJm = void 0), t !== this.IsEnable() && this.RLf?.()
    }
    xLf(t) {
        t = t.GetComponent(215);
        this.bLf = t.ListenForTagAddOrRemove(923901365, this.PLf), t.HasTag(923901365) && this.ALf()
    }
    ULf() {
        this.bLf?.EndTask(), this.bLf = void 0
    }
    ALf() {
        this.TLf && this.DLf(), this.BLf(this.CJm)
    }
    async BLf(t) {
        this.EntityId = t.Id;
        var e = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(101);
        e && (this.TLf = new SpecialEnergyBarMotorcycle_1.SpecialEnergyBarMotorcycle, this.TLf.InitMotorcycleData(t, e), await this.TLf.InitByPathAsync(this.sit, e.PrefabPath))
    }
    DLf() {
        this.TLf && (this.TLf.Destroy(), this.TLf = void 0)
    }
}
exports.MotorcycleSpecialEnergyBar = MotorcycleSpecialEnergyBar;
//# sourceMappingURL=MotorcycleSpecialEnergyBar.js.map