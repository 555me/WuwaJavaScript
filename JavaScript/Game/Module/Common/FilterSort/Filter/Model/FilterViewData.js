"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FilterResultData = exports.PhantomFilterViewData = exports.FilterViewData = void 0;
const StringBuilder_1 = require("../../../../../../Core/Utils/StringBuilder");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
PublicUtil_1 = require("../../../../../Common/PublicUtil");
ModelManager_1 = require("../../../../../Manager/ModelManager");
FilterSortDefine_1 = require("../../FilterSortDefine");
class FilterViewData
{

    constructor(t, e)
    {

        this.UniqueId = t;
        this.ConfirmFunction = e
    }
}
class PhantomFilterViewData extends(exports.FilterViewData = FilterViewData)
{

    constructor(t, e, i, r, s)
    {

        super(t, i);
        this.UniqueId = t;
        this.GroupId = e;
        this.ConfirmFunction = i;
        this.GetFilteredDataListFunc = r;
        this.OnFilterViewClose = s
    }
}
exports.PhantomFilterViewData = PhantomFilterViewData;
class FilterResultData
{

    constructor()
    {

        this.B0h = 0;
        this.aDt = new Map;
        this.UniqueId = FilterSortDefine_1.FILTER_SORT_UNVALUE_UNIQUE_ID;
        this.UniqueId = ++FilterResultData.Npd
    }
    get ConfigId()
    {

        return this.B0h
    }
    SetConfigId(t)
    {

        this.B0h = t
    }
    AddSingleRuleData(t, e, i)
    {

        let r = this.aDt.get(t);
        (r = r || new Map).set(e, i);
        this.aDt.set(t, r)
    }
    SetSelectRuleData(t, e)
    {

        this.aDt.set(t, e)
    }
    SetRuleData(t)
    {

        this.aDt = t
    }
    GetSelectRuleDataById(t)
    {

        return this.aDt.get(t)
    }
    GetSelectRuleData()
    {

        return this.aDt
    }
    ClearSelectRuleData()
    {

        this.aDt.clear()
    }
    ShowAllFilterContent()
    {

        var e = new StringBuilder_1.StringBuilder;
        for (const t of this.aDt.values())
            for (var [i, r] of t)
            {

                var s;
                i = ModelManager_1.ModelManager.PhantomBattleModel.GetMainAttributeCost(i);
                let t = r;
                0 !== i && (s = PublicUtil_1.PublicUtil.GetConfigTextByKey("PhantomFilterCostSuffix"); t = "" + r + StringUtils_1.StringUtils.Format(s, i.toString())), e.Append(t), e.Append(",")
            }
        return e.RemoveLast(1), e.ToString()
    }
    ConvertToStorageData()
    {

        const r = new Map;
        return this.aDt.forEach((t, e) =>
        {

            const i = [];
            t.forEach((t, e) =>
            {

                i.push(e)
            }), r.set(e, i)
        }),
        {

            ConfigId: this.ConfigId,
            SelectRuleMap: r
        }
    }
}(exports.FilterResultData = FilterResultData).Npd = 0;
//# sourceMappingURL=FilterViewData.js.map
