"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolParamByActivityIdAndKey = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolParam_1 = require("../Config/SolarSchoolParam");
DB = "db_solarschool.db";
FILE = "d.第二索拉_主表.xlsx";
TABLE = "SolarSchoolParam";
COMMAND = "select BinData from `SolarSchoolParam` where ActivityId=? AND Key=?";
KEY_PREFIX = "SolarSchoolParamByActivityIdAndKey";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolParamByActivityIdAndKey.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolParamByActivityIdAndKey.GetConfig");
CONFIG_STAT_PREFIX = "configSolarSchoolParamByActivityIdAndKey.GetConfig(";
exports.configSolarSchoolParamByActivityIdAndKey = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o, n; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${n})`);
        a = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a)
        {
            if (i)
            {
                var e = KEY_PREFIX + `#${o}#${n})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1.ConfigCommon.BindString(handleId, 2, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["ActivityId", o], ["Key", n]))
            {
                e = void 0;
                if ([a, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", o], ["Key", n]), a)
                {
                    const r = SolarSchoolParam_1.SolarSchoolParam.getRootAsSolarSchoolParam(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return i && (a = KEY_PREFIX + `#${o}#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, r)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolParamByActivityIdAndKey.js.map
