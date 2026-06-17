"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HandBookConfig = void 0;
const AnimalHandBookAll_1 = require("../../../Core/Define/ConfigQuery/AnimalHandBookAll");
AnimalHandBookById_1 = require("../../../Core/Define/ConfigQuery/AnimalHandBookById");
AnimalHandBookByMeshId_1 = require("../../../Core/Define/ConfigQuery/AnimalHandBookByMeshId");
ChipHandBookAll_1 = require("../../../Core/Define/ConfigQuery/ChipHandBookAll");
ChipHandBookById_1 = require("../../../Core/Define/ConfigQuery/ChipHandBookById");
ChipHandBookByType_1 = require("../../../Core/Define/ConfigQuery/ChipHandBookByType");
ChipTypeAll_1 = require("../../../Core/Define/ConfigQuery/ChipTypeAll");
ChipTypeById_1 = require("../../../Core/Define/ConfigQuery/ChipTypeById");
GeographyHandBookAll_1 = require("../../../Core/Define/ConfigQuery/GeographyHandBookAll");
GeographyHandBookById_1 = require("../../../Core/Define/ConfigQuery/GeographyHandBookById");
GeographyHandBookByTabType_1 = require("../../../Core/Define/ConfigQuery/GeographyHandBookByTabType");
GeographyHandBookByTabTypeAndType_1 = require("../../../Core/Define/ConfigQuery/GeographyHandBookByTabTypeAndType");
GeographyHandBookByType_1 = require("../../../Core/Define/ConfigQuery/GeographyHandBookByType");
GeographyTabTypeAll_1 = require("../../../Core/Define/ConfigQuery/GeographyTabTypeAll");
GeographyTabTypeById_1 = require("../../../Core/Define/ConfigQuery/GeographyTabTypeById");
GeographyTypeAll_1 = require("../../../Core/Define/ConfigQuery/GeographyTypeAll");
GeographyTypeById_1 = require("../../../Core/Define/ConfigQuery/GeographyTypeById");
HandBookEntranceAll_1 = require("../../../Core/Define/ConfigQuery/HandBookEntranceAll");
HandBookEntranceById_1 = require("../../../Core/Define/ConfigQuery/HandBookEntranceById");
HandBookQuestTabAll_1 = require("../../../Core/Define/ConfigQuery/HandBookQuestTabAll");
ItemHandBookAll_1 = require("../../../Core/Define/ConfigQuery/ItemHandBookAll");
ItemHandBookById_1 = require("../../../Core/Define/ConfigQuery/ItemHandBookById");
ItemHandBookByType_1 = require("../../../Core/Define/ConfigQuery/ItemHandBookByType");
ItemHandBookTypeAll_1 = require("../../../Core/Define/ConfigQuery/ItemHandBookTypeAll");
ItemHandBookTypeById_1 = require("../../../Core/Define/ConfigQuery/ItemHandBookTypeById");
MonsterHandBookAll_1 = require("../../../Core/Define/ConfigQuery/MonsterHandBookAll");
MonsterHandBookById_1 = require("../../../Core/Define/ConfigQuery/MonsterHandBookById");
MonsterHandBookByMonsterId_1 = require("../../../Core/Define/ConfigQuery/MonsterHandBookByMonsterId");
MonsterHandBookByType_1 = require("../../../Core/Define/ConfigQuery/MonsterHandBookByType");
MonsterHandBookTypeAll_1 = require("../../../Core/Define/ConfigQuery/MonsterHandBookTypeAll");
MonsterHandBookTypeById_1 = require("../../../Core/Define/ConfigQuery/MonsterHandBookTypeById");
NounHandBookAll_1 = require("../../../Core/Define/ConfigQuery/NounHandBookAll");
NounHandBookById_1 = require("../../../Core/Define/ConfigQuery/NounHandBookById");
NounHandBookByType_1 = require("../../../Core/Define/ConfigQuery/NounHandBookByType");
NounTypeAll_1 = require("../../../Core/Define/ConfigQuery/NounTypeAll");
NounTypeById_1 = require("../../../Core/Define/ConfigQuery/NounTypeById");
PhantomFetterHandBookAll_1 = require("../../../Core/Define/ConfigQuery/PhantomFetterHandBookAll");
PhantomHandBookAll_1 = require("../../../Core/Define/ConfigQuery/PhantomHandBookAll");
PhantomHandBookById_1 = require("../../../Core/Define/ConfigQuery/PhantomHandBookById");
PhantomHandBookPageAll_1 = require("../../../Core/Define/ConfigQuery/PhantomHandBookPageAll");
PhotographHandBookAll_1 = require("../../../Core/Define/ConfigQuery/PhotographHandBookAll");
PhotographHandBookById_1 = require("../../../Core/Define/ConfigQuery/PhotographHandBookById");
PhotographHandBookByType_1 = require("../../../Core/Define/ConfigQuery/PhotographHandBookByType");
PlotHandBookConfigByQuestId_1 = require("../../../Core/Define/ConfigQuery/PlotHandBookConfigByQuestId");
PlotTypeAll_1 = require("../../../Core/Define/ConfigQuery/PlotTypeAll");
PlotTypeById_1 = require("../../../Core/Define/ConfigQuery/PlotTypeById");
WeaponHandBookAll_1 = require("../../../Core/Define/ConfigQuery/WeaponHandBookAll");
WeaponHandBookById_1 = require("../../../Core/Define/ConfigQuery/WeaponHandBookById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class HandBookConfig extends ConfigBase_1.ConfigBase
{

    constructor()
    {

        super(...arguments);
        this.Rei = void 0
    }
    GetPhantomHandBookConfig()
    {

        return PhantomHandBookAll_1.configPhantomHandBookAll.GetConfigList()
    }
    GetPhantomFetterHandBookConfig()
    {

        return PhantomFetterHandBookAll_1.configPhantomFetterHandBookAll.GetConfigList()
    }
    GetPhantomHandBookConfigById(e)
    {

        return PhantomHandBookById_1.configPhantomHandBookById.GetConfig(e)
    }
    GetPhantomHandBookPageConfig()
    {

        return PhantomHandBookPageAll_1.configPhantomHandBookPageAll.GetConfigList()
    }
    GetHandBookEntranceConfig(e)
    {

        return HandBookEntranceById_1.configHandBookEntranceById.GetConfig(e)
    }
    GetHandBookEntranceConfigList()
    {

        return HandBookEntranceAll_1.configHandBookEntranceAll.GetConfigList()
    }
    GetWeaponHandBookConfig(e)
    {

        return WeaponHandBookById_1.configWeaponHandBookById.GetConfig(e)
    }
    GetWeaponHandBookConfigList()
    {

        return WeaponHandBookAll_1.configWeaponHandBookAll.GetConfigList()
    }
    GetMonsterHandBookConfigById(e)
    {

        return MonsterHandBookById_1.configMonsterHandBookById.GetConfig(e)
    }
    GetMonsterHandBookConfigByMonsterId(e)
    {

        return MonsterHandBookByMonsterId_1.configMonsterHandBookByMonsterId.GetConfig(e)
    }
    GetMonsterHandBookConfigByType(e)
    {

        return MonsterHandBookByType_1.configMonsterHandBookByType.GetConfigList(e)
    }
    GetMonsterHandBookTypeConfig()
    {

        return MonsterHandBookTypeAll_1.configMonsterHandBookTypeAll.GetConfigList()
    }
    GetMonsterHandBookTypeConfigById(e)
    {

        return MonsterHandBookTypeById_1.configMonsterHandBookTypeById.GetConfig(e)
    }
    GetMonsterHandBookConfigList()
    {

        return MonsterHandBookAll_1.configMonsterHandBookAll.GetConfigList()
    }
    GetItemHandBookConfigById(e)
    {

        return ItemHandBookById_1.configItemHandBookById.GetConfig(e)
    }
    GetItemHandBookConfigList()
    {

        return ItemHandBookAll_1.configItemHandBookAll.GetConfigList()
    }
    GetItemHandBookConfigByType(e)
    {

        return ItemHandBookByType_1.configItemHandBookByType.GetConfigList(e)
    }
    GetItemHandBookTypeConfigList()
    {

        return ItemHandBookTypeAll_1.configItemHandBookTypeAll.GetConfigList()
    }
    GetItemHandBookTypeConfig(e)
    {

        return ItemHandBookTypeById_1.configItemHandBookTypeById.GetConfig(e)
    }
    GetAnimalHandBookConfigList()
    {

        return AnimalHandBookAll_1.configAnimalHandBookAll.GetConfigList()
    }
    GetAnimalHandBookConfigById(e)
    {

        return AnimalHandBookById_1.configAnimalHandBookById.GetConfig(e)
    }
    GetAnimalHandBookConfigByMeshId(e)
    {

        if (!this.Rei)
        {

            this.Rei = new Map;
            for (const o of AnimalHandBookAll_1.configAnimalHandBookAll.GetConfigList()) this.Rei.set(o.MeshId, o.Id)
        }
        if (this.Rei.get(e)) return AnimalHandBookByMeshId_1.configAnimalHandBookByMeshId.GetConfig(e)
    }
    GetAllChipHandBookConfig()
    {

        return ChipHandBookAll_1.configChipHandBookAll.GetConfigList()
    }
    GetChipHandBookConfigList(e)
    {

        return ChipHandBookByType_1.configChipHandBookByType.GetConfigList(e)
    }
    GetChipHandBookConfig(e)
    {

        return ChipHandBookById_1.configChipHandBookById.GetConfig(e)
    }
    GetChipTypeConfigList()
    {

        return ChipTypeAll_1.configChipTypeAll.GetConfigList()
    }
    GetChipTypeConfig(e)
    {

        return ChipTypeById_1.configChipTypeById.GetConfig(e)
    }
    GetNounHandBookConfig(e)
    {

        return NounHandBookById_1.configNounHandBookById.GetConfig(e)
    }
    GetNounHandBookConfigList(e)
    {

        return NounHandBookByType_1.configNounHandBookByType.GetConfigList(e)
    }
    GetNounTypeConfigList()
    {

        return NounTypeAll_1.configNounTypeAll.GetConfigList()
    }
    GetNounTypeConfig(e)
    {

        return NounTypeById_1.configNounTypeById.GetConfig(e)
    }
    GetNounTypeConfigAll()
    {

        return NounHandBookAll_1.configNounHandBookAll.GetConfigList()
    }
    GetGeographyHandBookConfig(e)
    {

        return GeographyHandBookById_1.configGeographyHandBookById.GetConfig(e)
    }
    GetAllGeographyHandBookConfig()
    {

        return GeographyHandBookAll_1.configGeographyHandBookAll.GetConfigList()
    }
    GetGeographyHandBookConfigByType(e)
    {

        return GeographyHandBookByType_1.configGeographyHandBookByType.GetConfigList(e)
    }
    GetGeographyHandBookConfigByTabType(e)
    {

        return GeographyHandBookByTabType_1.configGeographyHandBookByTabType.GetConfigList(e)
    }
    GetGeographyHandBookConfigByTabTypeAndType(e, o)
    {

        return GeographyHandBookByTabTypeAndType_1.configGeographyHandBookByTabTypeAndType.GetConfigList(e, o)
    }
    GetGeographyTypeConfig(e)
    {

        return GeographyTypeById_1.configGeographyTypeById.GetConfig(e)
    }
    GetGeographyTypeConfigList()
    {

        return GeographyTypeAll_1.configGeographyTypeAll.GetConfigList()
    }
    GetGeographyTabList()
    {

        return GeographyTabTypeAll_1.configGeographyTabTypeAll.GetConfigList()
    }
    GetGeographyTabTypeById(e)
    {

        return GeographyTabTypeById_1.configGeographyTabTypeById.GetConfig(e)
    }
    GetAllPlotHandBookConfig()
    {

        return PhotographHandBookAll_1.configPhotographHandBookAll.GetConfigList()
    }
    GetPlotHandBookConfig(e)
    {

        return PhotographHandBookById_1.configPhotographHandBookById.GetConfig(e)
    }
    GetPlotHandBookConfigByType(e)
    {

        return PhotographHandBookByType_1.configPhotographHandBookByType.GetConfigList(e)
    }
    GetPlotTypeConfig(e)
    {

        return PlotTypeById_1.configPlotTypeById.GetConfig(e)
    }
    GetPlotTypeConfigList()
    {

        return PlotTypeAll_1.configPlotTypeAll.GetConfigList()
    }
    GetQuestTabList()
    {

        return HandBookQuestTabAll_1.configHandBookQuestTabAll.GetConfigList()
    }
    GetQuestTab(e)
    {

        for (const o of HandBookQuestTabAll_1.configHandBookQuestTabAll.GetConfigList())
            if (o.Type === e) return o
    }
    GetQuestPlotConfig(e)
    {

        return PlotHandBookConfigByQuestId_1.configPlotHandBookConfigByQuestId.GetConfig(e)
    }
}
exports.HandBookConfig = HandBookConfig;
//# sourceMappingURL=HandBookConfig.js.map
