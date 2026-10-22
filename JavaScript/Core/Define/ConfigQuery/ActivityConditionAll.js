"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configActivityConditionAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
ActivityCondition_1 = require("../Config/ActivityCondition");
DB = "db_activitycondition.db";
FILE = "h.活动条件.xlsx";
TABLE = "ActivityCondition";
COMMAND = "select BinData from `ActivityCondition`";
KEY_PREFIX = "ActivityConditionAll";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configActivityConditionAll.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configActivityConditionAll.GetConfigList");
exports.configActivityConditionAll = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (i = !0) =>
    {
        var o;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(); o = ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair))
        {
            if (i)
            {
                var t = KEY_PREFIX + ")";
                const C = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (C) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            const C = new Array;
            for (;;)
            {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var n = void 0;
                if ([o, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !o) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                n = ActivityCondition_1.ActivityCondition.getRootAsActivityCondition(new byte_buffer_1.ByteBuffer(new Uint8Array(n.buffer)));
                C.push(n)
            }
            return i && (t = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(t, C, C.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ActivityConditionAll.js.map
