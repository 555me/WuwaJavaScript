"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configRoverRogueBlessRoleByUnlockInsId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
RoverRogueBlessRole_1 = require("../Config/RoverRogueBlessRole");
DB = "db_roverlike.db";
FILE = "f.俯视肉鸽_局外.xlsx";
TABLE = "RoverRogueBlessRole";
COMMAND = "select BinData from `RoverRogueBlessRole` where UnlockInsId=?";
KEY_PREFIX = "RoverRogueBlessRoleByUnlockInsId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRoverRogueBlessRoleByUnlockInsId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRoverRogueBlessRoleByUnlockInsId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configRoverRogueBlessRoleByUnlockInsId.GetConfigList(";
exports.configRoverRogueBlessRoleByUnlockInsId = {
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
                const s = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (s) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), s
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const s = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["UnlockInsId", o])) break;
                    var g = void 0;
                    if ([i, g] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["UnlockInsId", o]), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    g = RoverRogueBlessRole_1.RoverRogueBlessRole.getRootAsRoverRogueBlessRole(new byte_buffer_1.ByteBuffer(new Uint8Array(g.buffer)));
                    s.push(g)
                }
                return e && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, s, s.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), s
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RoverRogueBlessRoleByUnlockInsId.js.map
