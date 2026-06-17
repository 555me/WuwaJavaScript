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
    ConfigCommon_1.ConfigCommon.ClearLangAllStatementId(TABLE, DB), langCache.clear()
}
exports.configMultiTextLang = {
    Init: () => {
        initStat?.Start(), ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, DB, COMMAND), initStat?.Stop()
    },
    GetLocalText: (e, t = 0) => {},
    GetLocalTextNew: (e, t = void 0) => {
        if (LanguageSystem_1.LanguageSystem.GmShowLanguageKey) return o = LanguageSystem_1.LanguageSystem
            .GetCultureOrDefault(t), TABLE + `|${e}|` + o;
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getLocalTextStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph("" + LOCAL_TEXT_STAT_PREFIX + e + `, ${t})`);
        o?.Start();
        let n = langCache.get(e);
        n || (n = new Map, langCache.set(e, n));
        var i = LanguageSystem_1.LanguageSystem.GetCultureOrDefault(t);
        let a = n.get(i);
        if (a) return o?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
            .Stop(), a;
        var g = ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, DB, COMMAND, i);
        if (r = ConfigCommon_1.ConfigCommon.CheckStatement(g) && ConfigCommon_1.ConfigCommon.BindString(g, 1, e,
                ...logPair, ["Id", e]) && 0 < ConfigCommon_1.ConfigCommon.Step(g, !0, ...logPair, ["传入语言", t], [
                "查询语言", i
            ], ["文本Id", e])) {
            var C = void 0;
            if ([r, C] = ConfigCommon_1.ConfigCommon.GetValue(g, 0, ...logPair, ["传入语言", t], ["查询语言", i], [
                    "文本Id", e
                ]), r) {
                var r = DeserializeConfig_1.DeserializeConfig.ParseStringRange(C, 0, C.byteLength, ...logPair, [
                    "传入语言", t
                ], ["查询语言", i], ["文本Id", e]);
                if (r.Success) return a = r.Value, ConfigCommon_1.ConfigCommon.Reset(g), o?.Stop(),
                    getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(),
                    StringUtils_1.StringUtils.IsEmpty(a) && t !== CommonDefine_1.CHS && (C = exports
                        .configMultiTextLang.GetLocalTextNew(e, CommonDefine_1.CHS), StringUtils_1
                        .StringUtils.IsEmpty(C) || (r = void 0 === t ? "" : "|" + t, a = TEXTNOTFOUNT +
                            "|" + e + r)), n.set(i, a), a
            }
        }
        ConfigCommon_1.ConfigCommon.Reset(g), o?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon
            .AllConfigStatementStat.Stop()
    }
}, exports.ClearMultiTextLangStatementIdsAndCache = ClearMultiTextLangStatementIdsAndCache;
//# sourceMappingURL=MultiTextLang.js.map
