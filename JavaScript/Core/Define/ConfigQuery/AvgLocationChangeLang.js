"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configAvgLocationChangeLang = void 0;
const LanguageSystem_1 = require("../../Common/LanguageSystem");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DeserializeConfig_1 = require("../../Config/DeserializeConfig");
StringUtils_1 = require("../../Utils/StringUtils");
CommonDefine_1 = require("../CommonDefine");
TEXTNOTFOUNT = "text not found";
DB = "lang_avglocationchange.db";
TABLE = "AvgLocationChange";
COMMAND = "select content from `AvgLocationChange` where id = ?";
logPair = [["数据库", DB], ["表名", TABLE], ["语句", COMMAND]];
langCache = new Map;
initStat = Stats_1.Stat.CreateNoFlameGraph("configAvgLocationChangeLang.Init");
getLocalTextStat = Stats_1.Stat.CreateNoFlameGraph("configAvgLocationChangeLang.GetLocalText");
LOCAL_TEXT_STAT_PREFIX = "configAvgLocationChangeLang.GetLocalText(";
exports.configAvgLocationChangeLang = {
    Init: () =>
    {
        initStat?.Start(), ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, DB, COMMAND), initStat?.Stop()
    },
    GetLocalText: (o; n = void 0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getLocalTextStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph("" + LOCAL_TEXT_STAT_PREFIX + o + `, ${n})`);
        if (t?.Start(), LanguageSystem_1.LanguageSystem.GmShowLanguageKey) return i = LanguageSystem_1.LanguageSystem.GetCultureOrDefault(n), t?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), TABLE + `|${o}|` + i;
        let e = langCache.get(o);
        e || (e = new Map, langCache.set(o, e));
        var i = LanguageSystem_1.LanguageSystem.GetCultureOrDefault(n);
        let a = e.get(i);
        if (a) return t?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a;
        var g = ConfigCommon_1.ConfigCommon.GetLangStatementId(TABLE, DB, COMMAND, i);
        if (m = ConfigCommon_1.ConfigCommon.CheckStatement(g) && ConfigCommon_1.ConfigCommon.BindInt(g, 1, o, ...logPair, ["Id", o]) && 0 < ConfigCommon_1.ConfigCommon.Step(g, !0, ...logPair, ["传入语言", n], ["查询语言", i], ["文本Id", o]))
        {
            var C = void 0;
            if ([m, C] = ConfigCommon_1.ConfigCommon.GetValue(g, 0, ...logPair, ["传入语言", n], ["查询语言", i], ["文本Id", o]), m)
            {
                var m = DeserializeConfig_1.DeserializeConfig.ParseStringRange(C, 0, C.byteLength, ...logPair, ["传入语言", n], ["查询语言", i], ["文本Id", o]);
                if (m.Success) return a = m.Value, ConfigCommon_1.ConfigCommon.Reset(g), t?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), StringUtils_1.StringUtils.IsEmpty(a) && n !== CommonDefine_1.CHS && (C = exports.configAvgLocationChangeLang.GetLocalText(o, CommonDefine_1.CHS), StringUtils_1.StringUtils.IsEmpty(C) || (m = void 0 === n ? "" : "|" + n; a = TEXTNOTFOUNT + "|" + o + m)), e.set(i, a), a
            }
        }
        ConfigCommon_1.ConfigCommon.Reset(g), t?.Stop(), getLocalTextStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=AvgLocationChangeLang.js.map
