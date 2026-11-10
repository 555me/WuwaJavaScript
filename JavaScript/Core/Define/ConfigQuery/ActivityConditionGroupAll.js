"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configActivityConditionGroupAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
ActivityConditionGroup_1 = require("../Config/ActivityConditionGroup");
DB = "db_activitycondition.db";
FILE = "h.活动条件.xlsx";
TABLE = "ActivityConditionGroup";
COMMAND = "select BinData from `ActivityConditionGroup`";
KEY_PREFIX = "ActivityConditionGroupAll";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configActivityConditionGroupAll.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configActivityConditionGroupAll.GetConfigList");
exports.configActivityConditionGroupAll = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o = !0) =>
    {
        var i;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(); i = ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair))
        {
            if (o)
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
                if ([i, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                n = ActivityConditionGroup_1.ActivityConditionGroup.getRootAsActivityConditionGroup(new byte_buffer_1.ByteBuffer(new Uint8Array(n.buffer)));
                C.push(n)
            }
            return o && (t = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(t, C, C.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ActivityConditionGroupAll.js.map
