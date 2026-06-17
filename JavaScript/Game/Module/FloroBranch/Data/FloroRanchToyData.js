"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchToyData = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
ModelManager_1 = require("../../../Manager/ModelManager");
FloroRanchTagData_1 = require("./FloroRanchTagData");
class FloroRanchToyData
{

    constructor(t)
    {

        this.Lo = void 0;
        this.TagData = new FloroRanchTagData_1.FloroRanchTagData;
        this.Lo = t;
        this.TagData.SetTagId(this.Lo.Tag)
    }
    get Id()
    {

        return this.Lo.Id
    }
    GetToyType()
    {

        return this.Lo.Type
    }
    GetName()
    {

        return this.Lo.Name
    }
    get Name()
    {

        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.Lo.Name)
    }
    GetToyQualityData()
    {

        var t = this.Lo.RarityId;
        return ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRarity(t)
    }
    GetDeleteEarn()
    {

        return this.Lo.Remove
    }
    GetIcon()
    {

        return this.Lo.Icon
    }
    GetIsUnique()
    {

        return this.Lo.Unique
    }
    get Desc()
    {

        return this.TagData.Desc
    }
    GetRarity()
    {

        return this.Lo.RarityId
    }
    get IsAdaptAllRace()
    {

        return 0 === this.Lo.Race.length
    }
    GetRace()
    {

        var t = this.Lo.Race;
        return 0 === t.length ? -1 : t[0]
    }
    GetToyRaceData()
    {

        var t = this.GetRace();
        if (-1 !== t) return ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRaceData(t)
    }
    get InitLevel()
    {

        return this.Lo.Level
    }
    CheckCanSell()
    {

        return -1 !== this.GetDeleteEarn()
    }
}
exports.FloroRanchToyData = FloroRanchToyData;
//# sourceMappingURL=FloroRanchToyData.js.map
