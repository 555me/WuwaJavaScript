"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configRoleTowerStarGroupAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
RoleTowerStarGroup_1 = require("../Config/RoleTowerStarGroup");
DB = "db_roletower.db";
FILE = "j.角色爬塔_局内.xlsx";
TABLE = "RoleTowerStarGroup";
COMMAND = "select BinData from `RoleTowerStarGroup`";
KEY_PREFIX = "RoleTowerStarGroupAll";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRoleTowerStarGroupAll.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRoleTowerStarGroupAll.GetConfigList");
exports.configRoleTowerStarGroupAll = {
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
                var n = KEY_PREFIX + ")";
                const i = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (i) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
            }
            const i = new Array;
            for (;;)
            {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var e = void 0;
                if ([t, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                e = RoleTowerStarGroup_1.RoleTowerStarGroup.getRootAsRoleTowerStarGroup(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                i.push(e)
            }
            return o && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, i, i.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RoleTowerStarGroupAll.js.map
