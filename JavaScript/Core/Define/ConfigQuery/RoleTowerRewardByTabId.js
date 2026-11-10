"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configRoleTowerRewardByTabId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
RoleTowerReward_1 = require("../Config/RoleTowerReward");
DB = "db_roletower.db";
FILE = "j.角色爬塔_局外.xlsx";
TABLE = "RoleTowerReward";
COMMAND = "select BinData from `RoleTowerReward` where TabId=?";
KEY_PREFIX = "RoleTowerRewardByTabId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRoleTowerRewardByTabId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRoleTowerRewardByTabId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configRoleTowerRewardByTabId.GetConfigList(";
exports.configRoleTowerRewardByTabId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o; e = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`);
        i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (e)
            {
                var t = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (a) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const a = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["TabId", o])) break;
                    var r = void 0;
                    if ([i, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TabId", o]), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    r = RoleTowerReward_1.RoleTowerReward.getRootAsRoleTowerReward(new byte_buffer_1.ByteBuffer(new Uint8Array(r.buffer)));
                    a.push(r)
                }
                return e && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, a, a.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RoleTowerRewardByTabId.js.map
