"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ClearMultiTextLangStatementIdsAndCache = exports.configMultiTextLang = void 0;
const LanguageSystem_1 = require("../../Common/LanguageSystem");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DeserializeConfig_1 = require("../../Config/DeserializeConfig");
Macro_1 = require("../../Preprocessor/Macro");
StringUtils_1 = require("../../Utils/StringUtils");
CommonDefine_1 = require("../CommonDefine");
TEXTNOTFOUNT = "text not found";
DB = "lang_multi_text.db";
TABLE = "MultiText";
COMMAND = "select content from `MultiText` where id = ?";
SUB_DB_NAMES = ["lang_multi_text_1sthalf.db"];
COMMAND_WITH_REDIRECT_DB = "select content,redirectdbindex from `MultiText` where id = ?";
logPair = [["数据库", DB], ["表名", TABLE], ["语句", COMMAND]];
langCache = new Map;
initStat = Stats_1.Stat.CreateNoFlameGraph("configMultiTextLang.Init");
getLocalTextStat = Stats_1.Stat.CreateNoFlameGraph("configMultiTextLang.GetLocalTextNew");
LOCAL_TEXT_STAT_PREFIX = "configMultiTextLang.GetLocalTextNew(";

function ClearMultiTextLangStatementIdsAndCache()
{
    ConfigCommon_1.ConfigCommon.ClearLangAllStatementId(TABLE, DB);
    for (const o of SUB_DB_NAMES) ConfigCommon_1.ConfigCommon.ClearLangAllStatementId(TABLE, o);
    langCache.clear()
}
exports.configMultiTextLang = {
    Init: () =>
    {
        initStat?.Start(), ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, DB, COMMAND_WITH_REDIRECT_DB), initStat?.Stop()
    },
    GetLocalText: (o; e = 0) =>
    {},
    GetLocalTextNew: (o; e = void 0) =>
    {
        if (LanguageSystem_1.LanguageSystem.GmShowLanguageKey) return t = LanguageSystem_1.LanguageSystem.GetCultureOrDefault(e), TABLE + `|${o}|` + t;
        if (Macro_1.NOT_SHIPPING_ENVIRONMENT && "" !== LanguageSystem_1.LanguageSystem.GmReplaceTextContent) return LanguageSystem_1.LanguageSystem.GmReplaceTextContent;
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getLocalTextStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph("" + LOCAL_TEXT_STAT_PREFIX + o + `, ${e})`);
        t?.Start();
        let n = langCache.get(o);
        n || (n = new Map, langCache.set(o, n));
        var i = LanguageSystem_1.LanguageSystem.GetCultureOrDefault(e);
        let a = n.get(i);
        if (a) return t?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a;
        let C = ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, DB, COMMAND_WITH_REDIRECT_DB, i);
        g = ConfigCommon_1.ConfigCommon.CheckStatement(C) && ConfigCommon_1.ConfigCommon.BindString(C, 1, o, ...logPair, ["Id", o]) && 0 < ConfigCommon_1.ConfigCommon.Step(C, !0, ...logPair, ["传入语言", e], ["查询语言", i], ["文本Id", o]);
        if (g)
        {
            var [_, m] = ConfigCommon_1.ConfigCommon.GetValueInt(C, 1, ...logPair, ["传入语言", e], ["查询语言", i], ["文本Id", o]);
            if (_)
            {
                0 < m && (_ = ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, SUB_DB_NAMES[m - 1], COMMAND, i), (g = ConfigCommon_1.ConfigCommon.CheckStatement(_) && ConfigCommon_1.ConfigCommon.BindString(_, 1, o, ...logPair, ["Id", o]) && 0 < ConfigCommon_1.ConfigCommon.Step(_, !0, ...logPair, ["子数据库", SUB_DB_NAMES[m - 1]], ["传入语言", e], ["查询语言", i], ["文本Id", o])) ? (ConfigCommon_1.ConfigCommon.Reset(C); C = _) : ConfigCommon_1.ConfigCommon.Reset(_));
                m = void 0;
                if ([g, m] = ConfigCommon_1.ConfigCommon.GetValue(C, 0, ...logPair, ["传入语言", e], ["查询语言", i], ["文本Id", o]), g)
                {
                    var _ = DeserializeConfig_1.DeserializeConfig.ParseStringRange(m, 0, m.byteLength, ...logPair, ["传入语言", e], ["查询语言", i], ["文本Id", o]);
                    if (_.Success) return a = _.Value, ConfigCommon_1.ConfigCommon.Reset(C), t?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), StringUtils_1.StringUtils.IsEmpty(a) && e !== CommonDefine_1.CHS && (m = exports.configMultiTextLang.GetLocalTextNew(o, CommonDefine_1.CHS), StringUtils_1.StringUtils.IsEmpty(m) || (_ = void 0 === e ? "" : "|" + e; a = TEXTNOTFOUNT + "|" + o + _)), n.set(i, a), a
                }
            }
        }
        ConfigCommon_1.ConfigCommon.Reset(C), t?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
exports.ClearMultiTextLangStatementIdsAndCache = ClearMultiTextLangStatementIdsAndCache;
//# sourceMappingURL=MultiTextLang.js.map
