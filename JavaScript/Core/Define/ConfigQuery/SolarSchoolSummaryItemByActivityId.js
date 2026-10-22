"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolSummaryItemByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolSummaryItem_1 = require("../Config/SolarSchoolSummaryItem");
DB = "db_solarschool.db";
FILE = "d.第二索拉_局外结局.xlsx";
TABLE = "SolarSchoolSummaryItem";
COMMAND = "select BinData from `SolarSchoolSummaryItem` where ActivityId=?";
KEY_PREFIX = "SolarSchoolSummaryItemByActivityId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolSummaryItemByActivityId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolSummaryItemByActivityId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configSolarSchoolSummaryItemByActivityId.GetConfigList(";
exports.configSolarSchoolSummaryItemByActivityId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o; t = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`);
        n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (t)
            {
                var m = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(m);
                if (a) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const a = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", o])) break;
                    var e = void 0;
                    if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", o]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    e = SolarSchoolSummaryItem_1.SolarSchoolSummaryItem.getRootAsSolarSchoolSummaryItem(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    a.push(e)
                }
                return t && (m = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(m, a, a.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolSummaryItemByActivityId.js.map
