"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configActivityPermanentFilterById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ActivityPermanentFilter_1 = require("../Config/ActivityPermanentFilter"),
    DB = "db_activity.db",
    FILE = "h.活动.xlsx",
    TABLE = "ActivityPermanentFilter",
    COMMAND = "select BinData from `ActivityPermanentFilter` where Id=?",
    KEY_PREFIX = "ActivityPermanentFilterById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configActivityPermanentFilterById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configActivityPermanentFilterById.GetConfig"),
    CONFIG_STAT_PREFIX = "configActivityPermanentFilterById.GetConfig(";
exports.configActivityPermanentFilterById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (t, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`),
            o = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o) {
            if (i) {
                var e = KEY_PREFIX + `#${t})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t])) {
                e = void 0;
                if ([o, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), o) {
                    const r = ActivityPermanentFilter_1.ActivityPermanentFilter
                        .getRootAsActivityPermanentFilter(new byte_buffer_1.ByteBuffer(new Uint8Array(e
                            .buffer)));
                    return i && (o = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(o, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ActivityPermanentFilterById.js.map
