"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolAvgParamByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolAvgParam_1 = require("../Config/SolarSchoolAvgParam");
DB = "db_solarschool.db";
FILE = "d.第二索拉_剧情.xlsx";
TABLE = "SolarSchoolAvgParam";
COMMAND = "select BinData from `SolarSchoolAvgParam` where ActivityId=?";
KEY_PREFIX = "SolarSchoolAvgParamByActivityId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolAvgParamByActivityId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolAvgParamByActivityId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configSolarSchoolAvgParamByActivityId.GetConfigList(";
exports.configSolarSchoolAvgParamByActivityId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`);
        n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (i)
            {
                var a = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (e) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const e = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", o])) break;
                    var r = void 0;
                    if ([n, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", o]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    r = SolarSchoolAvgParam_1.SolarSchoolAvgParam.getRootAsSolarSchoolAvgParam(new byte_buffer_1.ByteBuffer(new Uint8Array(r.buffer)));
                    e.push(r)
                }
                return i && (a = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, e, e.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolAvgParamByActivityId.js.map
