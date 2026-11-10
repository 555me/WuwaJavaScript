"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configGameStatisticById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
GameStatistic_1 = require("../Config/GameStatistic");
DB = "db_platformchannel.db";
FILE = "p.平台渠道.xlsx";
TABLE = "GameStatistic";
COMMAND = "select BinData from `GameStatistic` where Id=?";
KEY_PREFIX = "GameStatisticById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configGameStatisticById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configGameStatisticById.GetConfig");
CONFIG_STAT_PREFIX = "configGameStatisticById.GetConfig(";
exports.configGameStatisticById = {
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
                const a = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (a) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t]))
            {
                e = void 0;
                if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), n)
                {
                    const a = GameStatistic_1.GameStatistic.getRootAsGameStatistic(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return o && (n = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, a)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=GameStatisticById.js.map
