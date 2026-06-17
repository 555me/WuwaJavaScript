"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FilterConfig = void 0;
const CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById");
FilterById_1 = require("../../../../../../Core/Define/ConfigQuery/FilterById");
FilterRuleById_1 = require("../../../../../../Core/Define/ConfigQuery/FilterRuleById");
FilterSortGroupById_1 = require("../../../../../../Core/Define/ConfigQuery/FilterSortGroupById");
ConfigBase_1 = require("../../../../../../Core/Framework/ConfigBase");
COST_4C = 4;
COST_3C = 3;
COST_1C = 1;
class FilterConfig extends ConfigBase_1.ConfigBase
{

    constructor()
    {

        super(...arguments);
        this.pgC = [];
        this.vgC = [];
        this.ygC = []
    }
    OnInit()
    {

        return this.pgC = CommonParamById_1.configCommonParamById.GetIntArrayConfig("Phantom4CMainProperty") ?? [];
        this.vgC = CommonParamById_1.configCommonParamById.GetIntArrayConfig("Phantom3CMainProperty") ?? [];
        this.ygC = CommonParamById_1.configCommonParamById.GetIntArrayConfig("Phantom1CMainProperty") ?? [], !0
    }
    GetFilterConfig(e)
    {

        return FilterById_1.configFilterById.GetConfig(e)
    }
    GetFilterRuleConfig(e)
    {

        return FilterRuleById_1.configFilterRuleById.GetConfig(e)
    }
    GetFilterId(e)
    {

        return FilterSortGroupById_1.configFilterSortGroupById.GetConfig(e).FilterId
    }
    GetCostByMainMainProp(e)
    {

        var r = [];
        return this.pgC.includes(e) && r.push(COST_4C);
        this.vgC.includes(e) && r.push(COST_3C);
        this.ygC.includes(e) && r.push(COST_1C), r
    }
    GetMainPropIdsByCost(e)
    {

        switch (e)
        {

            case COST_4C:
                return this.pgC;
            case COST_3C:
                return this.vgC;
            case COST_1C:
                return this.ygC;
            default:
                return []
        }
    }
}
exports.FilterConfig = FilterConfig;
//# sourceMappingURL=FilterConfig.js.map
