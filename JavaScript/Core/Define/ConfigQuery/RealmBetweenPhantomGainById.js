"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRealmBetweenPhantomGainById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RealmBetweenPhantomGain_1 = require("../Config/RealmBetweenPhantomGain"),
    DB = "db_realmbetween.db",
    FILE = "q.千岛路书3.5.xlsx",
    TABLE = "RealmBetweenPhantomGain",
    COMMAND = "select BinData from `RealmBetweenPhantomGain` where Id=?",
    KEY_PREFIX = "RealmBetweenPhantomGainById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRealmBetweenPhantomGainById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRealmBetweenPhantomGainById.GetConfig"),
    CONFIG_STAT_PREFIX = "configRealmBetweenPhantomGainById.GetConfig(";
exports.configRealmBetweenPhantomGainById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            t = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (e) {
                var i = KEY_PREFIX + `#${n})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (a) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), t) {
                    const a = RealmBetweenPhantomGain_1.RealmBetweenPhantomGain
                        .getRootAsRealmBetweenPhantomGain(new byte_buffer_1.ByteBuffer(new Uint8Array(i
                            .buffer)));
                    return e && (t = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RealmBetweenPhantomGainById.js.map
