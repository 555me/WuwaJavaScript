"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolInfluenceLevelByInfluenceTypeAndLevel = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolInfluenceLevel_1 = require("../Config/SolarSchoolInfluenceLevel");
DB = "db_solarschool.db";
FILE = "d.第二索拉_任务.xlsx";
TABLE = "SolarSchoolInfluenceLevel";
COMMAND = "select BinData from `SolarSchoolInfluenceLevel` where InfluenceType=? AND Level=?";
KEY_PREFIX = "SolarSchoolInfluenceLevelByInfluenceTypeAndLevel";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolInfluenceLevelByInfluenceTypeAndLevel.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolInfluenceLevelByInfluenceTypeAndLevel.GetConfig");
CONFIG_STAT_PREFIX = "configSolarSchoolInfluenceLevelByInfluenceTypeAndLevel.GetConfig(";
exports.configSolarSchoolInfluenceLevelByInfluenceTypeAndLevel = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (e, o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var l = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e}#${o})`);
        i = (l?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (n)
            {
                var f = KEY_PREFIX + `#${e}#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(f);
                if (t) return l?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && ConfigCommon_1.ConfigCommon.BindInt(handleId, 2, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["InfluenceType", e], ["Level", o]))
            {
                f = void 0;
                if ([i, f] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["InfluenceType", e], ["Level", o]), i)
                {
                    const t = SolarSchoolInfluenceLevel_1.SolarSchoolInfluenceLevel.getRootAsSolarSchoolInfluenceLevel(new byte_buffer_1.ByteBuffer(new Uint8Array(f.buffer)));
                    return n && (i = KEY_PREFIX + `#${e}#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, t)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), l?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        l?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolInfluenceLevelByInfluenceTypeAndLevel.js.map
