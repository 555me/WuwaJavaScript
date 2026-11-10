"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolBehaviorCategoryAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolBehaviorCategory_1 = require("../Config/SolarSchoolBehaviorCategory");
DB = "db_solarschool.db";
FILE = "d.第二索拉_主表.xlsx";
TABLE = "SolarSchoolBehaviorCategory";
COMMAND = "select BinData from `SolarSchoolBehaviorCategory`";
KEY_PREFIX = "SolarSchoolBehaviorCategoryAll";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolBehaviorCategoryAll.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolBehaviorCategoryAll.GetConfigList");
exports.configSolarSchoolBehaviorCategoryAll = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o = !0) =>
    {
        var t;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(); t = ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair))
        {
            if (o)
            {
                var i = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            const e = new Array;
            for (;;)
            {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var n = void 0;
                if ([t, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                n = SolarSchoolBehaviorCategory_1.SolarSchoolBehaviorCategory.getRootAsSolarSchoolBehaviorCategory(new byte_buffer_1.ByteBuffer(new Uint8Array(n.buffer)));
                e.push(n)
            }
            return o && (i = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(i, e, e.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolBehaviorCategoryAll.js.map
