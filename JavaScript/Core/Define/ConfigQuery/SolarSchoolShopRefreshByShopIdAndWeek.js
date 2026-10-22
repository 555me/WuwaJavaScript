"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolShopRefreshByShopIdAndWeek = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolShopRefresh_1 = require("../Config/SolarSchoolShopRefresh");
DB = "db_solarschool.db";
FILE = "d.第二索拉_投放.xlsx";
TABLE = "SolarSchoolShopRefresh";
COMMAND = "select BinData from `SolarSchoolShopRefresh` where ShopId=? AND Week=?";
KEY_PREFIX = "SolarSchoolShopRefreshByShopIdAndWeek";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolShopRefreshByShopIdAndWeek.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolShopRefreshByShopIdAndWeek.GetConfig");
CONFIG_STAT_PREFIX = "configSolarSchoolShopRefreshByShopIdAndWeek.GetConfig(";
exports.configSolarSchoolShopRefreshByShopIdAndWeek = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o, e; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${e})`);
        t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (n)
            {
                var r = KEY_PREFIX + `#${o}#${e})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (f) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1.ConfigCommon.BindInt(handleId, 2, e, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["ShopId", o], ["Week", e]))
            {
                r = void 0;
                if ([t, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ShopId", o], ["Week", e]), t)
                {
                    const f = SolarSchoolShopRefresh_1.SolarSchoolShopRefresh.getRootAsSolarSchoolShopRefresh(new byte_buffer_1.ByteBuffer(new Uint8Array(r.buffer)));
                    return n && (t = KEY_PREFIX + `#${o}#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, f)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolShopRefreshByShopIdAndWeek.js.map
