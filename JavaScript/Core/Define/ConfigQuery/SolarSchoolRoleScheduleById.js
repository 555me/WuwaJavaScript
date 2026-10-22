"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolRoleScheduleById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolRoleSchedule_1 = require("../Config/SolarSchoolRoleSchedule");
DB = "db_solarschool.db";
FILE = "d.第二索拉_角色.xlsx";
TABLE = "SolarSchoolRoleSchedule";
COMMAND = "select BinData from `SolarSchoolRoleSchedule` where Id=?";
KEY_PREFIX = "SolarSchoolRoleScheduleById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolRoleScheduleById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolRoleScheduleById.GetConfig");
CONFIG_STAT_PREFIX = "configSolarSchoolRoleScheduleById.GetConfig(";
exports.configSolarSchoolRoleScheduleById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; e = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        l = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (l)
        {
            if (e)
            {
                var i = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (t) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
            }
            if (l = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o]))
            {
                i = void 0;
                if ([l, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), l)
                {
                    const t = SolarSchoolRoleSchedule_1.SolarSchoolRoleSchedule.getRootAsSolarSchoolRoleSchedule(new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return e && (l = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(l, t)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolRoleScheduleById.js.map
