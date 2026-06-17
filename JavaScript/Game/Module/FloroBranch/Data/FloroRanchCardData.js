"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchCardData = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
ModelManager_1 = require("../../../Manager/ModelManager");
FloroRanchTagData_1 = require("./FloroRanchTagData");
class FloroRanchCardData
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
    GetName()
    {

        return this.Lo.Name
    }
    get Name()
    {

        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.Lo.Name)
    }
    get Desc()
    {

        return this.TagData.Desc
    }
    GetCardQualityData()
    {

        var t = this.Lo.RarityId;
        return ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRarity(t)
    }
    GetDeleteCost()
    {

        return this.Lo.Cost
    }
    GetIcon()
    {

        return this.Lo.Icon
    }
    GetRaceName()
    {

        var t = this.Lo.Race;
        return ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRaceData(t).GetRaceName()
    }
    GetBasicSalary()
    {

        return this.Lo.Salary
    }
    GetRace()
    {

        return this.Lo.Race
    }
    GetRarity()
    {

        return this.Lo.RarityId
    }
    GetCardSalary()
    {

        return this.Lo.Salary
    }
    GetSpineAtlas()
    {

        return this.Lo.Spine
    }
    GetSpineData()
    {

        return this.Lo.SpineSkeletonData
    }
    GetEvolveItemOffsetY()
    {

        return this.Lo.EvolveItemOffsetY
    }
    GetCardDefaultDirection()
    {

        return this.Lo.Towards
    }
    GetCardSpecialEffect()
    {

        return this.Lo.SpeicalEffectshow
    }
    get IsShowInHandBook()
    {

        return this.Lo.Illustration
    }
    get IsSpecialPhantom()
    {

        return this.Lo.IsSpecial
    }
    get Video()
    {

        return this.Lo.Video
    }
}
exports.FloroRanchCardData = FloroRanchCardData;
//# sourceMappingURL=FloroRanchCardData.js.map
