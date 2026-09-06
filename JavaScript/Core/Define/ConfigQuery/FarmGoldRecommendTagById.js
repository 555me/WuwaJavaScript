"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configFarmGoldRecommendTagById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
FarmGoldRecommendTag_1 = require("../Config/FarmGoldRecommendTag");
DB = "db_farmgold.db";
FILE = "b.爆金币活动.xlsx";
TABLE = "FarmGoldRecommendTag";
COMMAND = "select BinData from `FarmGoldRecommendTag` where Id=?";
KEY_PREFIX = "FarmGoldRecommendTagById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFarmGoldRecommendTagById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFarmGoldRecommendTagById.GetConfig");
CONFIG_STAT_PREFIX = "configFarmGoldRecommendTagById.GetConfig(";
exports.configFarmGoldRecommendTagById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        m = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (m)
        {
            if (n)
            {
                var i = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (t) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
            }
            if (m = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o]))
            {
                i = void 0;
                if ([m, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), m)
                {
                    const t = FarmGoldRecommendTag_1.FarmGoldRecommendTag.getRootAsFarmGoldRecommendTag(new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return n && (m = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(m, t)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FarmGoldRecommendTagById.js.map
