"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolTaskByTaskTab = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolTask_1 = require("../Config/SolarSchoolTask");
DB = "db_solarschool.db";
FILE = "d.第二索拉_局外结局.xlsx";
TABLE = "SolarSchoolTask";
COMMAND = "select BinData from `SolarSchoolTask` where TaskTab=?";
KEY_PREFIX = "SolarSchoolTaskByTaskTab";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolTaskByTaskTab.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolTaskByTaskTab.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configSolarSchoolTaskByTaskTab.GetConfigList(";
exports.configSolarSchoolTaskByTaskTab = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var a = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`);
        i = (a?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (n)
            {
                var t = KEY_PREFIX + `#${o})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (r) return a?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const r = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["TaskTab", o])) break;
                    var e = void 0;
                    if ([i, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TaskTab", o]), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    e = SolarSchoolTask_1.SolarSchoolTask.getRootAsSolarSchoolTask(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    r.push(e)
                }
                return n && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, r, r.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        a?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolTaskByTaskTab.js.map
