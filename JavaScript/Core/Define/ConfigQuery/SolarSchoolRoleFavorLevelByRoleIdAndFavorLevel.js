"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolRoleFavorLevelByRoleIdAndFavorLevel = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolRoleFavorLevel_1 = require("../Config/SolarSchoolRoleFavorLevel");
DB = "db_solarschool.db";
FILE = "d.第二索拉_角色.xlsx";
TABLE = "SolarSchoolRoleFavorLevel";
COMMAND = "select BinData from `SolarSchoolRoleFavorLevel` where RoleId=? AND FavorLevel=?";
KEY_PREFIX = "SolarSchoolRoleFavorLevelByRoleIdAndFavorLevel";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolRoleFavorLevelByRoleIdAndFavorLevel.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolRoleFavorLevelByRoleIdAndFavorLevel.GetConfig");
CONFIG_STAT_PREFIX = "configSolarSchoolRoleFavorLevelByRoleIdAndFavorLevel.GetConfig(";
exports.configSolarSchoolRoleFavorLevelByRoleIdAndFavorLevel = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o, e; l = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${e})`);
        a = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a)
        {
            if (l)
            {
                var i = KEY_PREFIX + `#${o}#${e})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (r) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1.ConfigCommon.BindInt(handleId, 2, e, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["RoleId", o], ["FavorLevel", e]))
            {
                i = void 0;
                if ([a, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleId", o], ["FavorLevel", e]), a)
                {
                    const r = SolarSchoolRoleFavorLevel_1.SolarSchoolRoleFavorLevel.getRootAsSolarSchoolRoleFavorLevel(new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return l && (a = KEY_PREFIX + `#${o}#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, r)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolRoleFavorLevelByRoleIdAndFavorLevel.js.map
