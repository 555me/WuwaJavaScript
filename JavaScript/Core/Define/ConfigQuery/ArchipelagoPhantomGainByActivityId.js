"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configArchipelagoPhantomGainByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
ArchipelagoPhantomGain_1 = require("../Config/ArchipelagoPhantomGain");
DB = "db_archipelago.db";
FILE = "q.千岛路书4.0.xlsx";
TABLE = "ArchipelagoPhantomGain";
COMMAND = "select BinData from `ArchipelagoPhantomGain` where ActivityId=?";
KEY_PREFIX = "ArchipelagoPhantomGainByActivityId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configArchipelagoPhantomGainByActivityId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configArchipelagoPhantomGainByActivityId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configArchipelagoPhantomGainByActivityId.GetConfigList(";
exports.configArchipelagoPhantomGainByActivityId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (i; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`);
        t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (o)
            {
                var a = KEY_PREFIX + `#${i})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (g) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair))
            {
                const g = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", i])) break;
                    var e = void 0;
                    if ([t, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", i]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    e = ArchipelagoPhantomGain_1.ArchipelagoPhantomGain.getRootAsArchipelagoPhantomGain(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    g.push(e)
                }
                return o && (a = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, g, g.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ArchipelagoPhantomGainByActivityId.js.map
