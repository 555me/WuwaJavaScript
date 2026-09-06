"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMatchThreeLevelById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MatchThreeLevel_1 = require("../Config/MatchThreeLevel");
DB = "db_activitymatchthree.db";
FILE = "s.三消活动.xlsx";
TABLE = "MatchThreeLevel";
COMMAND = "select BinData from `MatchThreeLevel` where Id=?";
KEY_PREFIX = "MatchThreeLevelById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMatchThreeLevelById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMatchThreeLevelById.GetConfig");
CONFIG_STAT_PREFIX = "configMatchThreeLevelById.GetConfig(";
exports.configMatchThreeLevelById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (e; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`);
        n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (o)
            {
                var i = KEY_PREFIX + `#${e})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (a) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", e]))
            {
                i = void 0;
                if ([n, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", e]), n)
                {
                    const a = MatchThreeLevel_1.MatchThreeLevel.getRootAsMatchThreeLevel(new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return o && (n = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, a)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MatchThreeLevelById.js.map
