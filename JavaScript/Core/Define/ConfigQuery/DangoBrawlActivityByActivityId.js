"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configDangoBrawlActivityByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DangoBrawlActivity_1 = require("../Config/DangoBrawlActivity");
DB = "db_dangobrawl.db";
FILE = "t.团子乱斗外围.xlsx";
TABLE = "DangoBrawlActivity";
COMMAND = "select BinData from `DangoBrawlActivity` where ActivityId=?";
KEY_PREFIX = "DangoBrawlActivityByActivityId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDangoBrawlActivityByActivityId.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDangoBrawlActivityByActivityId.GetConfig");
CONFIG_STAT_PREFIX = "configDangoBrawlActivityByActivityId.GetConfig(";
exports.configDangoBrawlActivityByActivityId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (t; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`);
        n = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (i)
            {
                var a = KEY_PREFIX + `#${t})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (e) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["ActivityId", t]))
            {
                a = void 0;
                if ([n, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", t]), n)
                {
                    const e = DangoBrawlActivity_1.DangoBrawlActivity.getRootAsDangoBrawlActivity(new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    return i && (n = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, e)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DangoBrawlActivityByActivityId.js.map
