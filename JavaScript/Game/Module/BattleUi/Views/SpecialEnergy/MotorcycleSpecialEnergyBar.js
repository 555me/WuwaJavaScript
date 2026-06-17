"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleSpecialEnergyBar = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
SpecialEnergyBarMotorcycle_1 = require("./Motorcycle/SpecialEnergyBarMotorcycle");
class MotorcycleSpecialEnergyBar
{

    constructor()
    {

        this.sit = void 0;
        this.EntityId = 0;
        this.qBf = void 0;
        this.rtf = void 0;
        this.OBf = void 0;
        this.GBf = void 0;
        this.FBf = () =>
        {

            this.NBf()
        };
        this.VBf = (t, e) =>
        {

            var i = this.IsEnable();
            e ? this.HBf() : this.jBf(), i !== this.IsEnable() && this.GBf?.()
        }
    }
    Init(t, e)
    {

        this.sit = t;
        this.GBf = e;
        this.NBf()
    }
    IsEnable()
    {

        return void 0 !== this.qBf
    }
    Destroy()
    {

        this.$Bf();
        this.jBf();
        this.rtf = void 0
    }
    Tick(t)
    {

        this.qBf?.Tick(t)
    }
    AddEvents()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged; this.FBf)
    }
    RemoveEvents()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged; this.FBf)
    }
    NBf()
    {

        var t = this.IsEnable();
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving ? (this.rtf = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.MotorcycleEntityHandle; this.$Bf(); this.WBf(this.rtf.Entity)) : (this.$Bf(); this.jBf(); this.rtf = void 0), t !== this.IsEnable() && this.GBf?.()
    }
    WBf(t)
    {

        t = t.GetComponent(220);
        this.OBf = t.ListenForTagAddOrRemove(923901365; this.VBf), t.HasTag(923901365) && this.HBf()
    }
    $Bf()
    {

        this.OBf?.EndTask();
        this.OBf = void 0
    }
    HBf()
    {

        this.qBf && this.jBf();
        this.QBf(this.rtf)
    }
    async QBf(t)
    {

        this.EntityId = t.Id;
        var e = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(101);
        e && (this.qBf = new SpecialEnergyBarMotorcycle_1.SpecialEnergyBarMotorcycle; this.qBf.InitMotorcycleData(t, e), await this.qBf.InitByPathAsync(this.sit, e.PrefabPath))
    }
    jBf()
    {

        this.qBf && (this.qBf.Destroy(); this.qBf = void 0)
    }
}
exports.MotorcycleSpecialEnergyBar = MotorcycleSpecialEnergyBar;
//# sourceMappingURL=MotorcycleSpecialEnergyBar.js.map
