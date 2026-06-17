"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseMonsterData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
class TrapDefenseMonsterData
{

    constructor(t)
    {

        this.Id = 0;
        this.IconPath = "";
        this.QualityId = 0;
        this.NameKey = "";
        this.Config = void 0;
        this.ConfigType = void 0;
        this.InTheInstance = !1;
        this.SortId = 0;
        this.Id = t
    }
    static Create(t)
    {

        var e = new TrapDefenseMonsterData(t.Id);
        return e.Config = t, e.AU(), e
    }
    AU()
    {

        this.ConfigType = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetMonsterTypeConfigById(this.Config.MonsterType);
        this.IconPath = this.ConfigType.Icon;
        this.NameKey = this.Config.Name;
        this.SortId = this.Config.Sort
    }
    GetShowActorLabelStr()
    {

        var t = this.Id;
        e = this.Config.SimpleCombatSubtypeId;
        return `Monster_${

t
}_tId-${

this.ConfigType.TemplateId
}_subId-${

e
}_inInst-` + this.InTheInstance
    }
    GetQualityPathDesc()
    {

        return this.GetRiskData()?.Config.DescQualityPath ?? "RiskType-QualityDesc-" + this.ConfigType.RiskType
    }
    GetQualityPathGrid()
    {

        return this.GetRiskData()?.Config.GridQualityPath ?? "RiskType-QualityGrid-" + this.ConfigType.RiskType
    }
    GetRiskData()
    {

        var t = this.ConfigType.RiskType;
        return ModelManager_1.ModelManager.TrapDefenseModel.ViewModelMonster.MonsterTypeDataMap.get(t)
    }
    IsBoss()
    {

        return 3 === this.ConfigType.RiskType
    }
    GetRiskTypeNameKey()
    {

        return this.GetRiskData()?.Config.Name ?? "RiskType-Name-" + this.ConfigType.RiskType
    }
    GetBodyTypeNameKey()
    {

        var t = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelMonster.GetMonsterBodyMap();
        e = this.ConfigType.BodyType;
        return t.get(e)?.Name ?? "BodyType-Name-" + e
    }
    GetAttrDataShowList()
    {

        var t = this.Config.SimpleCombatSubtypeId;
        e = this.ConfigType.TemplateId;
        const a = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetBuffData(e, t);
        return a ? this.Config.AttrShow.map(t =>
        {

            t = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetAttrShow(t);
            if (t.ToMonster)
            {

                const e = this.Config[t.ToMonster]?.toString() ?? "UnFind-" + t.ToMonster;
                return {

                    NameKey: t.Name,
                    IconPath: t.Icon,
                    Value: e
                }
            }
            const e = a[t.Key]?.toString() ?? "UnFind-" + t.Key;
            return {

                NameKey: t.Name,
                IconPath: t.Icon,
                Value: e
            }
        }) : []
    }
    GetTagDataShowList()
    {

        var e = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelMonster.GetMonsterTagMap();
        a = [];
        for (let t = 0; t < this.Config.Tag.length; t++)
        {

            var s = e.get(this.Config.Tag[t]);
            s = {

                IconPath: s.Icon,
                NameKey: s.Name,
                Value: this.Config.TagDesc[t]
            };
            a.push(s)
        }
        return a
    }
    GetGridTagPathList()
    {

        var t = this.GetTagDataShowList();
        return 0 < t.length ? t.map(t => t.IconPath) : [ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath("MonsterTagUnStateIcon") ?? "MonsterTagUnStateIcon"]
    }
    SetIsInTheInstance(t)
    {

        this.InTheInstance = t
    }
}
exports.TrapDefenseMonsterData = TrapDefenseMonsterData;
//# sourceMappingURL=TrapDefenseMonsterData.js.map
