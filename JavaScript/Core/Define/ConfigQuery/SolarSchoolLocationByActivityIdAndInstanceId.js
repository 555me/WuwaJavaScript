"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolLocationByActivityIdAndInstanceId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolLocation_1 = require("../Config/SolarSchoolLocation");
DB = "db_solarschool.db";
FILE = "d.第二索拉_地点.xlsx";
TABLE = "SolarSchoolLocation";
COMMAND = "select BinData from `SolarSchoolLocation` where ActivityId=? And InstanceId=?";
KEY_PREFIX = "SolarSchoolLocationByActivityIdAndInstanceId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolLocationByActivityIdAndInstanceId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolLocationByActivityIdAndInstanceId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configSolarSchoolLocationByActivityIdAndInstanceId.GetConfigList(";
exports.configSolarSchoolLocationByActivityIdAndInstanceId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o, n; t = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${n})`);
        a = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a)
        {
            if (t)
            {
                var e = KEY_PREFIX + `#${o}#${n})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1.ConfigCommon.BindInt(handleId, 2, n, ...logPair))
            {
                const r = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", o], ["InstanceId", n])) break;
                    var C = void 0;
                    if ([a, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", o], ["InstanceId", n]), !a) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    C = SolarSchoolLocation_1.SolarSchoolLocation.getRootAsSolarSchoolLocation(new byte_buffer_1.ByteBuffer(new Uint8Array(C.buffer)));
                    r.push(C)
                }
                return t && (e = KEY_PREFIX + `#${o}#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r, r.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolLocationByActivityIdAndInstanceId.js.map
