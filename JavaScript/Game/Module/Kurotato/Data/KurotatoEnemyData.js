"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoEnemyData = exports.KurotatoEnemyDetailBookBigItemDataWave = exports.KurotatoEnemyDetailBookBigItemDataAll = exports.KurotatoEnemyDetailBookBigItemData = exports.KurotatoEnemyCharacteristicData = exports.KurotatoEnemyBasePropertyData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
class KurotatoEnemyBasePropertyData
{
    constructor(t, a)
    {
        this.IconPath = "";
        this.Name = "";
        this.Value = 0;
        t = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterAttribute(t);
        t && (this.IconPath = t.Icon ?? ""; this.Name = t.Name ?? ""; this.Value = a)
    }
}
exports.KurotatoEnemyBasePropertyData = KurotatoEnemyBasePropertyData;
class KurotatoEnemyCharacteristicData
{
    constructor(t)
    {
        this.Id = 0;
        this.IconPath = "";
        this.Title = "";
        this.Desc = "";
        this.Id = t;
        t = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterTagById(t);
        t && (this.IconPath = t.Icon; this.Title = t.Name; this.Desc = t.Desc)
    }
}
exports.KurotatoEnemyCharacteristicData = KurotatoEnemyCharacteristicData;
class KurotatoEnemyDetailBookBigItemData
{
    constructor()
    {
        this.TargetLevel = 0;
        this.TabAllOrWave = 0;
        this.WaveMonsterIdToNum = new Map;
        this.MonsterGridItemDataList = [];
        this.CurSelectedGridItemData = void 0
    }
    GetMonsterGridItemDataList()
    {
        return this.MonsterGridItemDataList
    }
}
class KurotatoEnemyDetailBookBigItemDataAll extends(exports.KurotatoEnemyDetailBookBigItemData = KurotatoEnemyDetailBookBigItemData)
{
    constructor(t, a)
    {
        super();
        this.RiskType = 0;
        this.TabAllOrWave = 0;
        this.TargetLevel = t;
        this.RiskType = a;
        a = ConfigManager_1.ConfigManager.KurotatoConfig.GetWaveByLevelId(t);
        if (a && 0 !== a.length)
        {
            for (const o of a)
                if (1 !== o.WaveType)
                    for (const e of o?.MonsterSpawnGroup ?? [])
                    {
                        var i;
                        s = ConfigManager_1.ConfigManager.KurotatoConfig.GetSpawnById(e);
                        if (s)
                            for (const r of s.MonsterIds) this.WaveMonsterIdToNum.has(r) || 4 === (i = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterTypeById(r))?.RiskType || 5 === i?.RiskType || i?.RiskType !== this.RiskType || ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterConfigById(r)?.IsHideInBook || (this.WaveMonsterIdToNum.set(r, 1); this.MonsterGridItemDataList.push(new KurotatoEnemyData(r)))
                    }
            this.MonsterGridItemDataList.sort((t, a) => a.RiskType - t.RiskType)
        }
    }
}
exports.KurotatoEnemyDetailBookBigItemDataAll = KurotatoEnemyDetailBookBigItemDataAll;
class KurotatoEnemyDetailBookBigItemDataWave extends KurotatoEnemyDetailBookBigItemData
{
    constructor(t, a; i = 0)
    {
        super();
        this.ThisWave = 0;
        this.WaveStatus = 1;
        this.WaveMonsterIdToNum = new Map;
        this.IsHighDiff = !1;
        this.TabAllOrWave = 1;
        this.TargetLevel = t;
        this.ThisWave = a;
        this.WaveStatus = a === i ? -1 : a < i ? 0 : 1;
        i = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterByLevelIdAndWaveId(t, a);
        if (i)
        {
            for (const e of i.MonsterSpawnGroup)
            {
                var s = ConfigManager_1.ConfigManager.KurotatoConfig.GetSpawnById(e);
                if (s)
                    for (const r of s.MonsterIds)
                    {
                        var o = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterTypeById(r);
                        4 !== o?.RiskType && 5 !== o?.RiskType && (this.WaveMonsterIdToNum.has(r) ? this.WaveMonsterIdToNum.set(r; this.WaveMonsterIdToNum.get(r) + 1) : this.WaveMonsterIdToNum.set(r, 1))
                    }
            }
            for (const n of this.WaveMonsterIdToNum.keys()) ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterConfigById(n)?.IsHideInBook || this.MonsterGridItemDataList.push(new KurotatoEnemyData(n))
        }
        this.MonsterGridItemDataList.sort((t, a) => a.RiskType - t.RiskType)
    }
}
exports.KurotatoEnemyDetailBookBigItemDataWave = KurotatoEnemyDetailBookBigItemDataWave;
class KurotatoEnemyData
{
    constructor(t; a = 1)
    {
        this.MonsterId = 0;
        this.CountNum = 1;
        this.Name = "";
        this.Desc = "";
        this.IconPath = "";
        this.RiskType = 0;
        this.BodyType = 0;
        this.RiskTypeConfig = void 0;
        this.BodyTypeConfig = void 0;
        this.BasePropertyDataList = [];
        this.CharacteristicDataList = [];
        this.MonsterId = t;
        this.CountNum = a;
        a = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterConfigById(t);
        t = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterTypeById(t);
        if (a && t)
        {
            this.Name = a.Name;
            this.Desc = a.Desc;
            this.IconPath = t.Icon;
            this.RiskType = t.RiskType;
            this.BodyType = t.BodyType;
            this.RiskTypeConfig = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterRiskConfig(this.RiskType);
            this.BodyTypeConfig = ConfigManager_1.ConfigManager.KurotatoConfig.GetBodyTypeConfig(this.BodyType);
            var i;
            t = ConfigManager_1.ConfigManager.KurotatoConfig.GetBaseProperty(a.BasicProperty);
            s = (t && (s = t.LifeMax; i = t.MoveSpeed; t = t.Atk, 0 < s && this.BasePropertyDataList.push(new KurotatoEnemyBasePropertyData(1, s)), 0 < i && this.BasePropertyDataList.push(new KurotatoEnemyBasePropertyData(2, i)), 0 < t) && this.BasePropertyDataList.push(new KurotatoEnemyBasePropertyData(3, t)), a.Tag);
            for (const o of s) this.CharacteristicDataList.push(new KurotatoEnemyCharacteristicData(o))
        }
    }
    GetQualityPathGrid()
    {
        return this.RiskTypeConfig.GridQualityPath
    }
    GetGridTagPathList()
    {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterConfigById(this.MonsterId);
        return t ? 0 === (t = t.Tag.map(t => ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterTagById(t)?.Icon ?? "").filter(t => "" !== t)).length ? [ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath("MonsterTagUnStateIcon") ?? ""] : t : []
    }
    GetRiskTypeText()
    {
        return this.RiskTypeConfig ? this.RiskTypeConfig.Name : ""
    }
    GetBodyTypeText()
    {
        return this.BodyTypeConfig ? this.BodyTypeConfig.Name : ""
    }
}
exports.KurotatoEnemyData = KurotatoEnemyData;
//# sourceMappingURL=KurotatoEnemyData.js.map
