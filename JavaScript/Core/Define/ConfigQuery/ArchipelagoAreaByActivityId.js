"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configArchipelagoAreaByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
ArchipelagoArea_1 = require("../Config/ArchipelagoArea");
DB = "db_archipelago.db";
FILE = "q.千岛路书4.0.xlsx";
TABLE = "ArchipelagoArea";
COMMAND = "select BinData from `ArchipelagoArea` where ActivityId=?";
KEY_PREFIX = "ArchipelagoAreaByActivityId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configArchipelagoAreaByActivityId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configArchipelagoAreaByActivityId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configArchipelagoAreaByActivityId.GetConfigList(";
exports.configArchipelagoAreaByActivityId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (i; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`);
        n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (o)
            {
                var e = KEY_PREFIX + `#${i})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair))
            {
                const r = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", i])) break;
                    var a = void 0;
                    if ([n, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", i]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    a = ArchipelagoArea_1.ArchipelagoArea.getRootAsArchipelagoArea(new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    r.push(a)
                }
                return o && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r, r.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ArchipelagoAreaByActivityId.js.map
