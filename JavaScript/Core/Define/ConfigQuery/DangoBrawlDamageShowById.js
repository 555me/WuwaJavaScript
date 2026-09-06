"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configDangoBrawlDamageShowById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DangoBrawlDamageShow_1 = require("../Config/DangoBrawlDamageShow");
DB = "db_dangobrawl.db";
FILE = "t.团子乱斗战斗.xlsx";
TABLE = "DangoBrawlDamageShow";
COMMAND = "select BinData from `DangoBrawlDamageShow` where Id=?";
KEY_PREFIX = "DangoBrawlDamageShowById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDangoBrawlDamageShowById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDangoBrawlDamageShowById.GetConfig");
CONFIG_STAT_PREFIX = "configDangoBrawlDamageShowById.GetConfig(";
exports.configDangoBrawlDamageShowById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var a = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        t = (a?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (n)
            {
                var e = KEY_PREFIX + `#${o})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return a?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o]))
            {
                e = void 0;
                if ([t, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), t)
                {
                    const g = DangoBrawlDamageShow_1.DangoBrawlDamageShow.getRootAsDangoBrawlDamageShow(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return n && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, g)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        a?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DangoBrawlDamageShowById.js.map
