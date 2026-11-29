"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMechaScoreMultiplierConfigByTagName = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MechaScoreMultiplierConfig_1 = require("../Config/MechaScoreMultiplierConfig");
DB = "db_mechascoreconfig.db";
FILE = "j.机甲赛道计分配置.xlsx";
TABLE = "MechaScoreMultiplierConfig";
COMMAND = "select BinData from `MechaScoreMultiplierConfig` where TagName = ?";
KEY_PREFIX = "MechaScoreMultiplierConfigByTagName";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMechaScoreMultiplierConfigByTagName.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMechaScoreMultiplierConfigByTagName.GetConfig");
CONFIG_STAT_PREFIX = "configMechaScoreMultiplierConfigByTagName.GetConfig(";
exports.configMechaScoreMultiplierConfigByTagName = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        n = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (i)
            {
                var t = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (a) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (n = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["TagName", o]))
            {
                t = void 0;
                if ([n, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TagName", o]), n)
                {
                    const a = MechaScoreMultiplierConfig_1.MechaScoreMultiplierConfig.getRootAsMechaScoreMultiplierConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return i && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, a)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MechaScoreMultiplierConfigByTagName.js.map
