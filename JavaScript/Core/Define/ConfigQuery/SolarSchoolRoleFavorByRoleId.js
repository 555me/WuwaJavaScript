"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolRoleFavorByRoleId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolRoleFavor_1 = require("../Config/SolarSchoolRoleFavor");
DB = "db_solarschool.db";
FILE = "d.第二索拉_角色.xlsx";
TABLE = "SolarSchoolRoleFavor";
COMMAND = "select BinData from `SolarSchoolRoleFavor` where RoleId=?";
KEY_PREFIX = "SolarSchoolRoleFavorByRoleId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolRoleFavorByRoleId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolRoleFavorByRoleId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configSolarSchoolRoleFavorByRoleId.GetConfigList(";
exports.configSolarSchoolRoleFavorByRoleId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`);
        t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (n)
            {
                var e = KEY_PREFIX + `#${o})`;
                const l = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (l) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const l = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["RoleId", o])) break;
                    var a = void 0;
                    if ([t, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleId", o]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    a = SolarSchoolRoleFavor_1.SolarSchoolRoleFavor.getRootAsSolarSchoolRoleFavor(new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    l.push(a)
                }
                return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, l, l.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolRoleFavorByRoleId.js.map
