"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolInfluenceById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolInfluence_1 = require("../Config/SolarSchoolInfluence");
DB = "db_solarschool.db";
FILE = "d.第二索拉_任务.xlsx";
TABLE = "SolarSchoolInfluence";
COMMAND = "select BinData from `SolarSchoolInfluence` where Id=?";
KEY_PREFIX = "SolarSchoolInfluenceById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolInfluenceById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolInfluenceById.GetConfig");
CONFIG_STAT_PREFIX = "configSolarSchoolInfluenceById.GetConfig(";
exports.configSolarSchoolInfluenceById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        i = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (n)
            {
                var t = KEY_PREFIX + `#${o})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (f) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o]))
            {
                t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), i)
                {
                    const f = SolarSchoolInfluence_1.SolarSchoolInfluence.getRootAsSolarSchoolInfluence(new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return n && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, f)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolInfluenceById.js.map
