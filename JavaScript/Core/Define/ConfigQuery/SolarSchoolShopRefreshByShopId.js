"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolShopRefreshByShopId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolShopRefresh_1 = require("../Config/SolarSchoolShopRefresh");
DB = "db_solarschool.db";
FILE = "d.第二索拉_投放.xlsx";
TABLE = "SolarSchoolShopRefresh";
COMMAND = "select BinData from `SolarSchoolShopRefresh` where ShopId=?";
KEY_PREFIX = "SolarSchoolShopRefreshByShopId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolShopRefreshByShopId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolShopRefreshByShopId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configSolarSchoolShopRefreshByShopId.GetConfigList(";
exports.configSolarSchoolShopRefreshByShopId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`);
        e = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e)
        {
            if (n)
            {
                var t = KEY_PREFIX + `#${o})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (f) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const f = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ShopId", o])) break;
                    var r = void 0;
                    if ([e, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ShopId", o]), !e) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    r = SolarSchoolShopRefresh_1.SolarSchoolShopRefresh.getRootAsSolarSchoolShopRefresh(new byte_buffer_1.ByteBuffer(new Uint8Array(r.buffer)));
                    f.push(r)
                }
                return n && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, f, f.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolShopRefreshByShopId.js.map
