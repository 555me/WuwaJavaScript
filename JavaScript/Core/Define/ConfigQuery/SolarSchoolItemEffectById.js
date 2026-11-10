"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolItemEffectById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolItemEffect_1 = require("../Config/SolarSchoolItemEffect");
DB = "db_solarschool.db";
FILE = "d.第二索拉_投放.xlsx";
TABLE = "SolarSchoolItemEffect";
COMMAND = "select BinData from `SolarSchoolItemEffect` where Id=?";
KEY_PREFIX = "SolarSchoolItemEffectById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolItemEffectById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolItemEffectById.GetConfig");
CONFIG_STAT_PREFIX = "configSolarSchoolItemEffectById.GetConfig(";
exports.configSolarSchoolItemEffectById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; t = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e)
        {
            if (t)
            {
                var f = KEY_PREFIX + `#${o})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(f);
                if (i) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o]))
            {
                f = void 0;
                if ([e, f] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), e)
                {
                    const i = SolarSchoolItemEffect_1.SolarSchoolItemEffect.getRootAsSolarSchoolItemEffect(new byte_buffer_1.ByteBuffer(new Uint8Array(f.buffer)));
                    return t && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, i)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolItemEffectById.js.map
