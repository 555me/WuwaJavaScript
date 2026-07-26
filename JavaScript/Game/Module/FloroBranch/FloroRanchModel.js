"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FloroRanchModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
ObjectUtils_1 = require("../../../Core/Utils/ObjectUtils");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../Manager/ConfigManager");
FloroRanchAudioData_1 = require("./Data/FloroRanchAudioData");
FloroRanchCardData_1 = require("./Data/FloroRanchCardData");
FloroRanchCardGroupData_1 = require("./Data/FloroRanchCardGroupData");
FloroRanchCurrencyConfigData_1 = require("./Data/FloroRanchCurrencyConfigData");
FloroRanchRaceData_1 = require("./Data/FloroRanchRaceData");
FloroRanchRarityData_1 = require("./Data/FloroRanchRarityData");
FloroRanchSkillData_1 = require("./Data/FloroRanchSkillData");
FloroRanchTerrainData_1 = require("./Data/FloroRanchTerrainData");
FloroRanchToyData_1 = require("./Data/FloroRanchToyData");
class FloroRanchModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Yjm = new Map;
        this.Rnu = new Map;
        this.wnu = new Map;
        this.zmu = new Map;
        this.DRu = new Map;
        this.yDu = new Map;
        this.JUp = new Map;
        this.ZUp = new Map;
        this.eDp = new Map;
        this.tDp = new Map;
        this.iDp = new Map;
        this.rDp = void 0;
        this.oDp = void 0;
        this.OWc = 1e5
    }
    SetActivityData(a, o)
    {
        this.Yjm.has(a) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("FloroRanch", 79, "ActivityData already exists", ["activityType", a]) : this.Yjm.set(a, o)
    }
    GetActivityData(a = 0; o = !0)
    {
        a = this.Yjm.get(a);
        if (a || !o) return a;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "FloroRanchActivityData is undefined")
    }
    Anu()
    {
        this.Rnu.clear();
        for (const o of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchRarityConfigList())
        {
            var a = new FloroRanchRarityData_1.FloroRanchRarityData(o);
            this.Rnu.set(o.Id, a)
        }
    }
    GetFloroRanchRarity(a)
    {
        this.Rnu.size <= 0 && this.Anu();
        var o = this.Rnu.get(a);
        if (void 0 !== o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "Invalid FloroRanchRarity", ["id", a])
    }
    xnu()
    {
        this.wnu.clear();
        for (const o of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchTerrainConfigList())
        {
            var a = new FloroRanchTerrainData_1.FloroRanchTerrainData(o);
            this.wnu.set(o.Id, a)
        }
    }
    GetFloroRanchTerrain(a)
    {
        this.wnu.size <= 0 && this.xnu();
        var o = this.wnu.get(a);
        if (void 0 !== o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "Invalid FloroRanchTerrain", ["id", a])
    }
    Jmu()
    {
        this.zmu.clear();
        for (const r of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchAudioConfigList())
        {
            var o = new FloroRanchAudioData_1.FloroRanchAudioData(r);
            let a = this.zmu.get(r.CharacterType);
            a || (a = new Map; this.zmu.set(r.CharacterType, a));
            var t = a.get(r.Type) ?? [];
            t.push(o), a.set(r.Type, t)
        }
    }
    XNp(a, o)
    {
        return this.zmu.size <= 0 && this.Jmu();
        this.zmu.get(a)?.get(o)
    }
    GetFloroRanchRandomAudioDataByType(a; o = 0)
    {
        let t = this.XNp(o, a);
        if (!(void 0 === (t = (!t || t.length <= 0) && 0 !== o ? this.XNp(0, a) : t) || t.length <= 0)) return ObjectUtils_1.ObjectUtils.GetRandomArrayItem(t);
        Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 79, "Invalid FloroRanchAudio", ["type", a], ["characterType", o])
    }
    BRu()
    {
        this.DRu.clear();
        for (const o of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchCardGroupConfigList())
        {
            var a = new FloroRanchCardGroupData_1.FloroRanchCardGroupData(o);
            this.DRu.set(o.Id, a)
        }
    }
    GetFloroRanchCardGroup(a)
    {
        this.DRu.size <= 0 && this.BRu();
        var o = this.DRu.get(a);
        return void 0 === o && Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "Invalid FloroRanchCardGroup", ["id", a]), o
    }
    MDu()
    {
        this.yDu.clear();
        for (const o of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchCurrencyConfigList())
        {
            var a = new FloroRanchCurrencyConfigData_1.FloroRanchCurrencyConfigData(o);
            this.yDu.set(o.Id, a)
        }
    }
    GetFloroRanchCurrencyConfig(a)
    {
        this.yDu.size <= 0 && this.MDu();
        var o = this.yDu.get(a);
        return void 0 === o && Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 79, "Invalid FloroRanchCurrency", ["currencyType", a]), o
    }
    lnu()
    {
        this.JUp.clear();
        this.ZUp.clear();
        for (const t of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchCardConfigList())
        {
            var a;
            o = new FloroRanchCardData_1.FloroRanchCardData(t);
            this.JUp.set(t.Id, o), o.IsShowInHandBook && (a = t.Race; this.ZUp.has(a) || this.ZUp.set(a, []); this.ZUp.get(a).push(o))
        }
    }
    GetFloroRanchCardData(a)
    {
        this.JUp.size <= 0 && this.lnu();
        var o = this.JUp.get(a);
        return void 0 === o && Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "Invalid FloroRanchCardData", ["id", a]), o
    }
    GetFloroRanchCardDataListByRace(a)
    {
        return this.JUp.size <= 0 && this.lnu();
        this.ZUp.get(a)
    }
    GetFloroRanchCardDataMap()
    {
        return this.JUp.size <= 0 && this.lnu();
        this.JUp
    }
    unu()
    {
        this.eDp.clear();
        for (const o of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchToyConfigList())
        {
            var a = new FloroRanchToyData_1.FloroRanchToyData(o);
            this.eDp.set(o.Id, a)
        }
    }
    GetFloroRanchToyData(a)
    {
        this.eDp.size <= 0 && this.unu();
        var o = this.eDp.get(a);
        return void 0 === o && Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "Invalid FloroRanchToyData", ["id", a]), o
    }
    GetFloroRanchToyDataMap()
    {
        return this.eDp.size <= 0 && this.unu();
        this.eDp
    }
    _nu()
    {
        this.tDp.clear();
        for (const o of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchSkillConfigList())
        {
            var a = new FloroRanchSkillData_1.FloroRanchSkillData(o);
            this.tDp.set(o.Id, a)
        }
    }
    GetFloroRanchSkillData(a)
    {
        this.tDp.size <= 0 && this._nu();
        var o = this.tDp.get(a);
        return void 0 === o && Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 59, "Invalid FloroRanchSkillData", ["id", a]), o
    }
    GetFloroRanchSkillDataList()
    {
        this.tDp.size <= 0 && this._nu();
        var a = [...this.tDp.values()];
        return a.sort((a, o) => a.Id - o.Id), a
    }
    xEu()
    {
        this.iDp.clear();
        this.rDp = void 0;
        this.oDp = void 0;
        for (const o of ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchRaceConfigList())
        {
            var a = new FloroRanchRaceData_1.FloroRanchRaceData(o);
            this.iDp.set(o.Id, a)
        }
    }
    GetFloroRanchRaceData(a)
    {
        this.iDp.size <= 0 && this.xEu();
        var o = this.iDp.get(a);
        return void 0 === o && Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 72, "Invalid FloroRanchRaceData", ["id", a]), o
    }
    GetFloroRanchRaceDataList(a = !1)
    {
        if (this.iDp.size <= 0 && this.xEu(), !this.rDp || !this.oDp)
        {
            this.rDp = [];
            this.oDp = [];
            for (const o of this.iDp.values()) o.IsCommon || this.rDp.push(o);
            this.oDp.push(o);
            this.rDp.sort((a, o) => a.Id - o.Id);
            this.oDp.sort((a, o) => a.Id - o.Id)
        }
        return a ? this.oDp : this.rDp
    }
    GetFloroRanchRaceDataMap()
    {
        return this.iDp.size <= 0 && this.xEu();
        this.iDp
    }
    GetTaskTabList()
    {
        var a = [...ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchTaskTabConfigList()];
        return a.sort((a, o) => o.Sort - a.Sort), a
    }
    GetCoinText(a)
    {
        return a > this.OWc ? a.toExponential(2) : a.toString()
    }
    GetActivityDataType(a)
    {
        var o;
        return a ? (o = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchActivityConfig(a)) ? o.ActivityType : (Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanch", 79, "Invalid FloroRanchActivity", ["activityId", a]), 0) : 0
    }
    GetSkillStorageKeyByActivityType(a)
    {
        return 1 === a ? LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSkillIdWeekly : LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchSkillId
    }
}
exports.FloroRanchModel = FloroRanchModel;
//# sourceMappingURL=FloroRanchModel.js.map
