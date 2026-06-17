"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SortConfig = void 0;
const FilterSortConfigById_1 = require("../../../../../../Core/Define/ConfigQuery/FilterSortConfigById"),
    FilterSortGroupById_1 = require("../../../../../../Core/Define/ConfigQuery/FilterSortGroupById"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    SortById_1 = require("../../../../../../Core/Define/ConfigQuery/SortById"),
    SortRuleByIdAndDataId_1 = require("../../../../../../Core/Define/ConfigQuery/SortRuleByIdAndDataId"),
    ConfigBase_1 = require("../../../../../../Core/Framework/ConfigBase"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
class SortConfig extends ConfigBase_1.ConfigBase {
    GetSortConfig(e) {
        return SortById_1.configSortById.GetConfig(e)
    }
    GetSortRuleName(e, r) {
        e = SortRuleByIdAndDataId_1.configSortRuleByIdAndDataId.GetConfig(e, r);
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Name) ?? ""
    }
    GetSortRuleIcon(e, r) {
        return SortRuleByIdAndDataId_1.configSortRuleByIdAndDataId.GetConfig(e, r)
            .Icon
    }
    GetSortRuleAddType(e, r) {
        return SortRuleByIdAndDataId_1.configSortRuleByIdAndDataId.GetConfig(e, r)
            .AddType
    }
    GetSortRuleAttributeId(e, r) {
        return SortRuleByIdAndDataId_1.configSortRuleByIdAndDataId.GetConfig(e, r)
            .AttributeId
    }
    GetSortId(e) {
        return FilterSortGroupById_1.configFilterSortGroupById.GetConfig(e)
            .SortId
    }
    IsConfigSortSave(e, r) {
        e = FilterSortConfigById_1.configFilterSortConfigById.GetConfig(e);
        return !!e && e.SaveGroupId.includes(r)
    }
    GetConfigSortFormatId(e, r, t = "") {
        let o = e.toString() + "_" + r.toString();
        return StringUtils_1.StringUtils.IsBlank(t) || (o += "_" + t), o
    }
    GetSortFilterConfig(e) {
        return FilterSortConfigById_1.configFilterSortConfigById.GetConfig(e)
    }
}
exports.SortConfig = SortConfig;
//# sourceMappingURL=SortConfig.js.map
