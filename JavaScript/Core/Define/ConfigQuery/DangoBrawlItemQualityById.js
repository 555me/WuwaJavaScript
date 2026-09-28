"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configDangoBrawlItemQualityById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DangoBrawlItemQuality_1 = require("../Config/DangoBrawlItemQuality");
DB = "db_dangobrawl.db";
FILE = "t.团子乱斗外围.xlsx";
TABLE = "DangoBrawlItemQuality";
COMMAND = "select BinData from `DangoBrawlItemQuality` where Id=?";
KEY_PREFIX = "DangoBrawlItemQualityById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDangoBrawlItemQualityById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDangoBrawlItemQualityById.GetConfig");
CONFIG_STAT_PREFIX = "configDangoBrawlItemQualityById.GetConfig(";
exports.configDangoBrawlItemQualityById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (n)
            {
                var a = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (e) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o]))
            {
                a = void 0;
                if ([i, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), i)
                {
                    const e = DangoBrawlItemQuality_1.DangoBrawlItemQuality.getRootAsDangoBrawlItemQuality(new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    return n && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, e)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DangoBrawlItemQualityById.js.map
