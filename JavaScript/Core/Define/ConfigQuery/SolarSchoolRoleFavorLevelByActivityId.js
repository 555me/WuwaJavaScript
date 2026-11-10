"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolRoleFavorLevelByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolRoleFavorLevel_1 = require("../Config/SolarSchoolRoleFavorLevel");
DB = "db_solarschool.db";
FILE = "d.第二索拉_角色.xlsx";
TABLE = "SolarSchoolRoleFavorLevel";
COMMAND = "select BinData from `SolarSchoolRoleFavorLevel` where ActivityId=?";
KEY_PREFIX = "SolarSchoolRoleFavorLevelByActivityId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolRoleFavorLevelByActivityId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolRoleFavorLevelByActivityId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configSolarSchoolRoleFavorLevelByActivityId.GetConfigList(";
exports.configSolarSchoolRoleFavorLevelByActivityId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`);
        e = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e)
        {
            if (i)
            {
                var n = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (a) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const a = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", o])) break;
                    var l = void 0;
                    if ([e, l] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", o]), !e) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    l = SolarSchoolRoleFavorLevel_1.SolarSchoolRoleFavorLevel.getRootAsSolarSchoolRoleFavorLevel(new byte_buffer_1.ByteBuffer(new Uint8Array(l.buffer)));
                    a.push(l)
                }
                return i && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, a, a.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolRoleFavorLevelByActivityId.js.map
