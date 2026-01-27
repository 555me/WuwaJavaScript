"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ClearMultiTextLangStatementIdsAndCache = exports.configMultiTextLang = void 0;
const LanguageSystem_1 = require("../../Common/LanguageSystem"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DeserializeConfig_1 = require("../../Config/DeserializeConfig"),
    Macro_1 = require("../../Preprocessor/Macro"),
    StringUtils_1 = require("../../Utils/StringUtils"),
    CommonDefine_1 = require("../CommonDefine"),
    TEXTNOTFOUNT = "text not found",
    DB = "lang_multi_text.db",
    TABLE = "MultiText",
    COMMAND = "select content from `MultiText` where id = ?",
    SUB_DB_NAMES = ["lang_multi_text_1sthalf.db", "lang_multi_text_2ndhalf.db"],
    COMMAND_WITH_REDIRECT_DB = "select content,redirectdbindex from `MultiText` where id = ?",
    logPair = [
        ["数据库", DB],
        ["表名", TABLE],
        ["语句", COMMAND]
    ],
    langCache = new Map,
    initStat = Stats_1.Stat.CreateNoFlameGraph("configMultiTextLang.Init"),
    getLocalTextStat = Stats_1.Stat.CreateNoFlameGraph("configMultiTextLang.GetLocalTextNew"),
    LOCAL_TEXT_STAT_PREFIX = "configMultiTextLang.GetLocalTextNew(";

function ClearMultiTextLangStatementIdsAndCache() {
    ConfigCommon_1.ConfigCommon.ClearLangAllStatementId(TABLE, DB);
    for (const o of SUB_DB_NAMES) ConfigCommon_1.ConfigCommon.ClearLangAllStatementId(TABLE, o);
    langCache.clear()
}
exports.configMultiTextLang = {
    Init: () => {
        initStat?.Start(), ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, DB, COMMAND_WITH_REDIRECT_DB), initStat?.Stop()
    },
    GetLocalText: (o, t = 0) => {},
    GetLocalTextNew: (o, t = void 0) => {
        if (LanguageSystem_1.LanguageSystem.GmShowLanguageKey) return e = LanguageSystem_1.LanguageSystem.GetCultureOrDefault(t), TABLE + `|${o}|` + e;
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getLocalTextStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph("" + LOCAL_TEXT_STAT_PREFIX + o + `, ${t})`);
        e?.Start();
        let n = langCache.get(o);
        n || (n = new Map, langCache.set(o, n));
        var i = LanguageSystem_1.LanguageSystem.GetCultureOrDefault(t);
        let a = n.get(i);
        if (a) return e?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a;
        let C = ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, DB, COMMAND_WITH_REDIRECT_DB, i),
            _ = ConfigCommon_1.ConfigCommon.CheckStatement(C) && ConfigCommon_1.ConfigCommon.BindString(C, 1, o, ...logPair, ["Id", o]) && 0 < ConfigCommon_1.ConfigCommon.Step(C, !0, ...logPair, ["传入语言", t], ["查询语言", i], ["文本Id", o]);
        if (_) {
            var [g, m] = ConfigCommon_1.ConfigCommon.GetValueInt(C, 1, ...logPair, ["传入语言", t], ["查询语言", i], ["文本Id", o]);
            if (g) {
                0 < m && (g = ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, SUB_DB_NAMES[m - 1], COMMAND, i), (_ = ConfigCommon_1.ConfigCommon.CheckStatement(g) && ConfigCommon_1.ConfigCommon.BindString(g, 1, o, ...logPair, ["Id", o]) && 0 < ConfigCommon_1.ConfigCommon.Step(g, !0, ...logPair, ["子数据库", SUB_DB_NAMES[m - 1]], ["传入语言", t], ["查询语言", i], ["文本Id", o])) ? (ConfigCommon_1.ConfigCommon.Reset(C), C = g) : ConfigCommon_1.ConfigCommon.Reset(g));
                m = void 0;
                if ([_, m] = ConfigCommon_1.ConfigCommon.GetValue(C, 0, ...logPair, ["传入语言", t], ["查询语言", i], ["文本Id", o]), _) {
                    var g = DeserializeConfig_1.DeserializeConfig.ParseStringRange(m, 0, m.byteLength, ...logPair, ["传入语言", t], ["查询语言", i], ["文本Id", o]);
                    if (g.Success) return a = g.Value, ConfigCommon_1.ConfigCommon.Reset(C), e?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), StringUtils_1.StringUtils.IsEmpty(a) && t !== CommonDefine_1.CHS && (m = exports.configMultiTextLang.GetLocalTextNew(o, CommonDefine_1.CHS), StringUtils_1.StringUtils.IsEmpty(m) || (g = void 0 === t ? "" : "|" + t, a = TEXTNOTFOUNT + "|" + o + g)), n.set(i, a), a
                }
            }
        }
        ConfigCommon_1.ConfigCommon.Reset(C), e?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
}, exports.ClearMultiTextLangStatementIdsAndCache = ClearMultiTextLangStatementIdsAndCache;
//# sourceMappingURL=MultiTextLang.js.map