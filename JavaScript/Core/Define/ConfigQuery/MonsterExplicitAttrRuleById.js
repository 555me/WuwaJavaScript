"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMonsterExplicitAttrRuleById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MonsterExplicitAttrRule_1 = require("../Config/MonsterExplicitAttrRule");
DB = "db_monsterexplicitattr.db";
FILE = "g.怪物防御值外显.xlsx";
TABLE = "MonsterExplicitAttrRule";
COMMAND = "select BinData from `MonsterExplicitAttrRule` where Id=?";
KEY_PREFIX = "MonsterExplicitAttrRuleById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMonsterExplicitAttrRuleById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMonsterExplicitAttrRuleById.GetConfig");
CONFIG_STAT_PREFIX = "configMonsterExplicitAttrRuleById.GetConfig(";
exports.configMonsterExplicitAttrRuleById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (t; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`);
        n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (o)
            {
                var e = KEY_PREFIX + `#${t})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t]))
            {
                e = void 0;
                if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), n)
                {
                    const r = MonsterExplicitAttrRule_1.MonsterExplicitAttrRule.getRootAsMonsterExplicitAttrRule(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return o && (n = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, r)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MonsterExplicitAttrRuleById.js.map
