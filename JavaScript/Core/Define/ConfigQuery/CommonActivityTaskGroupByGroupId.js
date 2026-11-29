"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configCommonActivityTaskGroupByGroupId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
CommonActivityTaskGroup_1 = require("../Config/CommonActivityTaskGroup");
DB = "db_dicegame.db";
FILE = "h.活动通用奖励.xlsx";
TABLE = "CommonActivityTaskGroup";
COMMAND = "select BinData from `CommonActivityTaskGroup` where GruopId=?";
KEY_PREFIX = "CommonActivityTaskGroupByGroupId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configCommonActivityTaskGroupByGroupId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configCommonActivityTaskGroupByGroupId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configCommonActivityTaskGroupByGroupId.GetConfigList(";
exports.configCommonActivityTaskGroupByGroupId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`);
        n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (i)
            {
                var C = KEY_PREFIX + `#${o})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (m) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const m = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["GruopId", o])) break;
                    var e = void 0;
                    if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["GruopId", o]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    e = CommonActivityTaskGroup_1.CommonActivityTaskGroup.getRootAsCommonActivityTaskGroup(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    m.push(e)
                }
                return i && (C = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(C, m, m.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=CommonActivityTaskGroupByGroupId.js.map
