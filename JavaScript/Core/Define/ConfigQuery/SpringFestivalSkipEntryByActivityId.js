"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSpringFestivalSkipEntryByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SpringFestivalSkipEntry_1 = require("../Config/SpringFestivalSkipEntry"),
    DB = "db_spring26.db",
    FILE = "c.3.1春节活动外围.xlsx",
    TABLE = "SpringFestivalSkipEntry",
    COMMAND = "select BinData from `SpringFestivalSkipEntry` where Activity=?",
    KEY_PREFIX = "SpringFestivalSkipEntryByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSpringFestivalSkipEntryByActivityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSpringFestivalSkipEntryByActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configSpringFestivalSkipEntryByActivityId.GetConfigList(";
exports.configSpringFestivalSkipEntryByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`),
            o = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o) {
            if (t) {
                var e = KEY_PREFIX + `#${i})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair)) {
                const g = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["Activity", i]))
                break;
                    var r = void 0;
                    if ([o, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Activity", i]),
                        !o) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    r = SpringFestivalSkipEntry_1.SpringFestivalSkipEntry.getRootAsSpringFestivalSkipEntry(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(r.buffer)));
                    g.push(r)
                }
                return t && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, g, g.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SpringFestivalSkipEntryByActivityId.js.map
