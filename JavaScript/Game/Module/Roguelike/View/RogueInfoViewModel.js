"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RogueInfoViewModel = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
RoguelikeDefine_1 = require("../Define/RoguelikeDefine");
class RogueInfoViewModel
{

    constructor(e)
    {

        this.Rao = e;
        this.ShowCurrency = !0;
        this.DefaultPage = 0
    }
    get RogueInfo()
    {

        return this.Rao
    }
    get RoleEntry()
    {

        return this.Rao.RoleEntry
    }
    get PhantomEntry()
    {

        return this.Rao.PhantomEntry
    }
    get BuffEntryList()
    {

        return this.Rao.BuffEntryList
    }
    get SpecialEntryList()
    {

        return this.Rao.SpecialEntryList
    }
    GetElementInfoList()
    {

        var e = new Array;
        for (const r of ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId().ElementList)
        {

            var t = this.Rao.ElementDict.get(r) ?? 0;
            e.push(new RoguelikeDefine_1.ElementInfo(r, t))
        }
        return e
    }
    IsBuffEntryEmpty()
    {

        return this.BuffEntryList.length <= 0
    }
    IsSpecialEntryEmpty()
    {

        return this.SpecialEntryList.length <= 0
    }
    GetAttrList()
    {

        return this.Rao.GetShowAttrList()
    }
}
exports.RogueInfoViewModel = RogueInfoViewModel;
//# sourceMappingURL=RogueInfoViewModel.js.map
