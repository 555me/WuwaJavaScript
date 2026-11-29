"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ClearHotPatchTextLangStatementIdsAndCache = exports.configHotPatchTextLang = void 0;
const LanguageSystem_1 = require("../../Common/LanguageSystem");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DeserializeConfig_1 = require("../../Config/DeserializeConfig");
Macro_1 = require("../../Preprocessor/Macro");
StringUtils_1 = require("../../Utils/StringUtils");
CommonDefine_1 = require("../CommonDefine");
TEXTNOTFOUNT = "text not found";
DB = "lang_hot_patch.db";
TABLE = "HotPatchText";
COMMAND = "select content from `HotPatchText` where id = ?";
logPair = [["数据库", DB], ["表名", TABLE], ["语句", COMMAND]];
langCache = new Map;
initStat = Stats_1.Stat.CreateNoFlameGraph("configHotPatchTextLang.Init");
getLocalTextStat = Stats_1.Stat.CreateNoFlameGraph("configHotPatchTextLang.GetLocalTextNew");
LOCAL_TEXT_STAT_PREFIX = "configHotPatchTextLang.GetLocalTextNew(";

function ClearHotPatchTextLangStatementIdsAndCache()
{
    ConfigCommon_1.ConfigCommon.ClearLangAllStatementId(TABLE, DB), langCache.clear()
}
exports.configHotPatchTextLang = {
    Init: () =>
    {
        initStat?.Start(), ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, DB, COMMAND), initStat?.Stop()
    },
    GetLocalText: (t; e = 0) =>
    {},
    GetLocalTextNew: (t; e = void 0) =>
    {
        if (LanguageSystem_1.LanguageSystem.GmShowLanguageKey) return o = LanguageSystem_1.LanguageSystem.GetCultureOrDefault(e), TABLE + `|${t}|` + o;
        if (Macro_1.NOT_SHIPPING_ENVIRONMENT && "" !== LanguageSystem_1.LanguageSystem.GmReplaceTextContent) return LanguageSystem_1.LanguageSystem.GmReplaceTextContent;
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getLocalTextStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph("" + LOCAL_TEXT_STAT_PREFIX + t + `, ${e})`);
        o?.Start();
        let n = langCache.get(t);
        n || (n = new Map, langCache.set(t, n));
        var a = LanguageSystem_1.LanguageSystem.GetCultureOrDefault(e);
        let i = n.get(a);
        if (i) return o?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i;
        var g = ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, DB, COMMAND, a);
        if (C = ConfigCommon_1.ConfigCommon.CheckStatement(g) && ConfigCommon_1.ConfigCommon.BindString(g, 1, t, ...logPair, ["Id", t]) && 0 < ConfigCommon_1.ConfigCommon.Step(g, !0, ...logPair, ["传入语言", e], ["查询语言", a], ["文本Id", t]))
        {
            var r = void 0;
            if ([C, r] = ConfigCommon_1.ConfigCommon.GetValue(g, 0, ...logPair, ["传入语言", e], ["查询语言", a], ["文本Id", t]), C)
            {
                var C = DeserializeConfig_1.DeserializeConfig.ParseStringRange(r, 0, r.byteLength, ...logPair, ["传入语言", e], ["查询语言", a], ["文本Id", t]);
                if (C.Success) return i = C.Value, ConfigCommon_1.ConfigCommon.Reset(g), o?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), StringUtils_1.StringUtils.IsEmpty(i) && e !== CommonDefine_1.CHS && (r = exports.configHotPatchTextLang.GetLocalTextNew(t, CommonDefine_1.CHS), StringUtils_1.StringUtils.IsEmpty(r) || (C = void 0 === e ? "" : "|" + e; i = TEXTNOTFOUNT + "|" + t + C)), n.set(a, i), i
            }
        }
        ConfigCommon_1.ConfigCommon.Reset(g), o?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
exports.ClearHotPatchTextLangStatementIdsAndCache = ClearHotPatchTextLangStatementIdsAndCache;
//# sourceMappingURL=HotPatchTextLang.js.map
