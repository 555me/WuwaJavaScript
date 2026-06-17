"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBdBuffData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
class TrapDefenseBdBuffData
{

    constructor(t)
    {

        this.Id = 0;
        this.Level = 1;
        this.Config = void 0;
        this.BdBuffConfig = void 0;
        this.IsShowStrengthen = !1;
        this.IsActive = !1;
        this.IsUnlock = !1;
        this.MaxLevel = 1;
        this.Id = t
    }
    static Create(t)
    {

        var e = new TrapDefenseBdBuffData(t.Id);
        return e.AU(t), e
    }
    AU(t)
    {

        this.Config = t;
        this.MaxLevel = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBdBuffListByGroupId(t.Id).length;
        this.qVu()
    }
    qVu()
    {

        var t = this.Level;
        e = this.Config.Id;
        i = this.BdBuffConfig;
        this.BdBuffConfig = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBdBuffByLevelAndGroup(t, e) ?? i
    }
    SetLevel(t)
    {

        this.Level === t || t < 1 || t > this.MaxLevel || (this.Level = t; this.qVu())
    }
    SetActive(t)
    {

        this.IsActive = t
    }
    SetUnlock(t)
    {

        this.IsUnlock = t
    }
    GetActiveBdProgressNum()
    {

        return this.IsActive ? this.BdBuffConfig.Level : 0
    }
    IsStrengthenFinish()
    {

        return this.IsStrengthen(this.BdBuffConfig)
    }
    IsCanStrengthen()
    {

        return 1 < this.MaxLevel
    }
    IsStrengthen(t)
    {

        return 1 < t.Level
    }
    GetBelongBdData()
    {

        var t = this.Config.BelongBd;
        return ModelManager_1.ModelManager.TrapDefenseModel.RougeModeData.BdDataMap.get(t)
    }
    SetIsShowStrengthen(t)
    {

        this.IsShowStrengthen = t
    }
    GetStrengthenConfig()
    {

        return !this.IsStrengthenFinish() && this.IsCanStrengthen() && ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBdBuffByLevelAndGroup(this.Level + 1; this.Config.Id) || this.BdBuffConfig
    }
    GetStrengthenBeforeConfig()
    {

        if (this.IsStrengthenFinish())
        {

            var t = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetBdBuffByLevelAndGroup(1; this.Config.Id);
            if (t) return t
        }
        return this.BdBuffConfig
    }
    GetShowBdBuffConfig(t)
    {

        return t ? this.BdBuffConfig : this.IsShowStrengthen ? this.GetStrengthenConfig() : this.GetStrengthenBeforeConfig()
    }
    IsCanSwitchStrengthen(t)
    {

        return !t && !!this.IsCanStrengthen() && this.IsUnlock
    }
    ActiveAddBuff()
    {

        this.IsActive ? this.SetLevel(2) : this.SetActive(!0)
    }
    GetShowActorLabelStr()
    {

        var t = this.Id;
        e = this.Config.Quality;
        return `BdBuff_${

t
}_Bid-${

this.BdBuffConfig.Id
}_Quality-${

e
}_Lv-${

this.BdBuffConfig.Level
}_Active-${

this.IsActive
}_Unlock-${

this.IsUnlock
}_MaxLv-` + this.MaxLevel
    }
}
exports.TrapDefenseBdBuffData = TrapDefenseBdBuffData;
//# sourceMappingURL=TrapDefenseBdBuffData.js.map
