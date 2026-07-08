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
    GetLocalText: (o; t = 0) =>
    {},
    GetLocalTextNew: (o; t = void 0) =>
    {
        if (LanguageSystem_1.LanguageSystem.GmShowLanguageKey) return e = LanguageSystem_1.LanguageSystem.GetCultureOrDefault(t), TABLE + `|${o}|` + e;
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getLocalTextStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph("" + LOCAL_TEXT_STAT_PREFIX + o + `, ${t})`);
        e?.Start();
        let n = langCache.get(o);
        n || (n = new Map, langCache.set(o, n));
        var i = LanguageSystem_1.LanguageSystem.GetCultureOrDefault(t);
        let C = n.get(i);
        if (C) return e?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C;
        let a = ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, DB, COMMAND_WITH_REDIRECT_DB, i);
        g = ConfigCommon_1.ConfigCommon.CheckStatement(a) && ConfigCommon_1.ConfigCommon.BindString(a, 1, o, ...logPair, ["Id", o]) && 0 < ConfigCommon_1.ConfigCommon.Step(a, !0, ...logPair, ["传入语言", t], ["查询语言", i], ["文本Id", o]);
        if (g)
        {
            var [m, _] = ConfigCommon_1.ConfigCommon.GetValueInt(a, 1, ...logPair, ["传入语言", t], ["查询语言", i], ["文本Id", o]);
            if (m)
            {
                0 < _ && (m = ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, SUB_DB_NAMES[_ - 1], COMMAND, i), (g = ConfigCommon_1.ConfigCommon.CheckStatement(m) && ConfigCommon_1.ConfigCommon.BindString(m, 1, o, ...logPair, ["Id", o]) && 0 < ConfigCommon_1.ConfigCommon.Step(m, !0, ...logPair, ["子数据库", SUB_DB_NAMES[_ - 1]], ["传入语言", t], ["查询语言", i], ["文本Id", o])) ? (ConfigCommon_1.ConfigCommon.Reset(a); a = m) : ConfigCommon_1.ConfigCommon.Reset(m));
                _ = void 0;
                if ([g, _] = ConfigCommon_1.ConfigCommon.GetValue(a, 0, ...logPair, ["传入语言", t], ["查询语言", i], ["文本Id", o]), g)
                {
                    var m = DeserializeConfig_1.DeserializeConfig.ParseStringRange(_, 0, _.byteLength, ...logPair, ["传入语言", t], ["查询语言", i], ["文本Id", o]);
                    if (m.Success) return C = m.Value, ConfigCommon_1.ConfigCommon.Reset(a), e?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), StringUtils_1.StringUtils.IsEmpty(C) && t !== CommonDefine_1.CHS && (_ = exports.configMultiTextLang.GetLocalTextNew(o, CommonDefine_1.CHS), StringUtils_1.StringUtils.IsEmpty(_) || (m = void 0 === t ? "" : "|" + t; C = TEXTNOTFOUNT + "|" + o + m)), n.set(i, C), C
                }
            }
        }
        ConfigCommon_1.ConfigCommon.Reset(a), e?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
exports.ClearMultiTextLangStatementIdsAndCache = ClearMultiTextLangStatementIdsAndCache;
//# sourceMappingURL=MultiTextLang.js.map
