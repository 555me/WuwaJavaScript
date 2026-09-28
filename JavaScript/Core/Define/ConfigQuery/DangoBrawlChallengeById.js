"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configDangoBrawlChallengeById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DangoBrawlChallenge_1 = require("../Config/DangoBrawlChallenge");
DB = "db_dangobrawl.db";
FILE = "t.团子乱斗外围.xlsx";
TABLE = "DangoBrawlChallenge";
COMMAND = "select BinData from `DangoBrawlChallenge` where Id=?";
KEY_PREFIX = "DangoBrawlChallengeById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDangoBrawlChallengeById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDangoBrawlChallengeById.GetConfig");
CONFIG_STAT_PREFIX = "configDangoBrawlChallengeById.GetConfig(";
exports.configDangoBrawlChallengeById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (n; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`);
        a = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a)
        {
            if (o)
            {
                var t = KEY_PREFIX + `#${n})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (g) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n]))
            {
                t = void 0;
                if ([a, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), a)
                {
                    const g = DangoBrawlChallenge_1.DangoBrawlChallenge.getRootAsDangoBrawlChallenge(new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return o && (a = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, g)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DangoBrawlChallengeById.js.map
