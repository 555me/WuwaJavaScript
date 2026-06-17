"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoEnemyData = exports.KurotatoEnemyDetailBookBigItemDataWave = exports.KurotatoEnemyDetailBookBigItemDataAll = exports.KurotatoEnemyDetailBookBigItemData = exports.KurotatoEnemyCharacteristicData = exports.KurotatoEnemyBasePropertyData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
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
        this.Name = "";
        this.Desc = "";
        this.Id = t;
        t = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterTagById(t);
        t && (this.IconPath = t.Icon; this.Name = t.Name)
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
            for (const s of a)
                for (const e of s?.MonsterSpawnGroup ?? [])
                {

                    var o = ConfigManager_1.ConfigManager.KurotatoConfig.GetSpawnById(e);
                    if (o)
                        for (const i of o.MonsterIds) this.WaveMonsterIdToNum.has(i) || ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterTypeById(i)?.RiskType === this.RiskType && (this.WaveMonsterIdToNum.set(i, 1); this.MonsterGridItemDataList.push(new KurotatoEnemyData(i)))
                }
    }
}
exports.KurotatoEnemyDetailBookBigItemDataAll = KurotatoEnemyDetailBookBigItemDataAll;
class KurotatoEnemyDetailBookBigItemDataWave extends KurotatoEnemyDetailBookBigItemData
{

    constructor(t, a; o = 0)
    {

        super();
        this.ThisWave = 0;
        this.WaveStatus = 1;
        this.WaveMonsterIdToNum = new Map;
        this.IsHighDiff = !1;
        this.TabAllOrWave = 1;
        this.TargetLevel = t;
        this.ThisWave = a;
        this.WaveStatus = a === o ? -1 : a < o ? 0 : 1;
        var s, e;
        o = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterByLevelIdAndWaveId(t, a);
        if (o)
        {

            for (const r of o.MonsterSpawnGroup)
            {

                var i = ConfigManager_1.ConfigManager.KurotatoConfig.GetSpawnById(r);
                if (i)
                    for (const n of i.MonsterIds) this.WaveMonsterIdToNum.has(n) ? this.WaveMonsterIdToNum.set(n; this.WaveMonsterIdToNum.get(n) + 1) : this.WaveMonsterIdToNum.set(n, 1)
            }
            for ([s, e] of this.WaveMonsterIdToNum) this.MonsterGridItemDataList.push(new KurotatoEnemyData(s, e))
        }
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
            var o;
            t = ConfigManager_1.ConfigManager.KurotatoConfig.GetBaseProperty(a.BasicProperty);
            s = (t && (s = t.LifeMax; o = t.MoveSpeed; t = t.Atk, 0 < s && this.BasePropertyDataList.push(new KurotatoEnemyBasePropertyData(1, s)), 0 < o && this.BasePropertyDataList.push(new KurotatoEnemyBasePropertyData(2, o)), 0 < t) && this.BasePropertyDataList.push(new KurotatoEnemyBasePropertyData(3, t)), a.Tag);
            for (const e of s) this.CharacteristicDataList.push(new KurotatoEnemyCharacteristicData(e))
        }
    }
    GetQualityPathGrid()
    {

        return this.RiskTypeConfig.GridQualityPath
    }
    GetGridTagPathList()
    {

        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetMonsterConfigById(this.MonsterId);
        if (!t) return [];
        var a = ModelManager_1.ModelManager.KurotatoModel.GetMonsterTagMap();
        o = [];
        for (const e of t.Tag)
        {

            var s = a.get(e);
            o.push(s.Icon)
        }
        return [ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath("MonsterTagUnStateIcon") ?? "MonsterTagUnStateIcon"]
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
