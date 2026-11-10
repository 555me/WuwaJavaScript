"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configRoleTowerEchoLevelByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
RoleTowerEchoLevel_1 = require("../Config/RoleTowerEchoLevel");
DB = "db_roletower.db";
FILE = "j.角色爬塔_局内.xlsx";
TABLE = "RoleTowerEchoLevel";
COMMAND = "select BinData from `RoleTowerEchoLevel` where ActivityId=?";
KEY_PREFIX = "RoleTowerEchoLevelByActivityId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRoleTowerEchoLevelByActivityId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRoleTowerEchoLevelByActivityId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configRoleTowerEchoLevelByActivityId.GetConfigList(";
exports.configRoleTowerEchoLevelByActivityId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o; e = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`);
        t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (e)
            {
                var n = KEY_PREFIX + `#${o})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (C) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const C = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", o])) break;
                    var r = void 0;
                    if ([t, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", o]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    r = RoleTowerEchoLevel_1.RoleTowerEchoLevel.getRootAsRoleTowerEchoLevel(new byte_buffer_1.ByteBuffer(new Uint8Array(r.buffer)));
                    C.push(r)
                }
                return e && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, C, C.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RoleTowerEchoLevelByActivityId.js.map
