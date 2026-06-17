"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRealmBetweenConfigByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RealmBetweenConfig_1 = require("../Config/RealmBetweenConfig"),
    DB = "db_realmbetween.db",
    FILE = "q.千岛路书3.5.xlsx",
    TABLE = "RealmBetweenConfig",
    COMMAND = "select BinData from `RealmBetweenConfig` where ActivityId=?",
    KEY_PREFIX = "RealmBetweenConfigByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRealmBetweenConfigByActivityId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRealmBetweenConfigByActivityId.GetConfig"),
    CONFIG_STAT_PREFIX = "configRealmBetweenConfigByActivityId.GetConfig(";
exports.configRealmBetweenConfigByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            t = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (n) {
                var i = KEY_PREFIX + `#${e})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (C) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ActivityId", e])) {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", e]),
                    t) {
                    const C = RealmBetweenConfig_1.RealmBetweenConfig.getRootAsRealmBetweenConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return n && (t = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RealmBetweenConfigByActivityId.js.map
