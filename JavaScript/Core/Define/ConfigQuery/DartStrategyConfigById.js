"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configDartStrategyConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DartStrategyConfig_1 = require("../Config/DartStrategyConfig");
DB = "db_dartstrategyconfig.db";
FILE = "k.可视化编辑/c.Csv/f.飞镖策略/*.csv*";
TABLE = "DartStrategyConfig";
COMMAND = "select BinData from `DartStrategyConfig` where Id=?";
KEY_PREFIX = "DartStrategyConfigById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDartStrategyConfigById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDartStrategyConfigById.GetConfig");
CONFIG_STAT_PREFIX = "configDartStrategyConfigById.GetConfig(";
exports.configDartStrategyConfigById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (t; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`);
        i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (o)
            {
                var e = KEY_PREFIX + `#${t})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t]))
            {
                e = void 0;
                if ([i, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), i)
                {
                    const g = DartStrategyConfig_1.DartStrategyConfig.getRootAsDartStrategyConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return o && (i = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, g)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DartStrategyConfigById.js.map
