"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configArtemisByDay = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    Artemis_1 = require("../Config/Artemis"),
    DB = "db_artemis.db",
    FILE = "a.爱弥斯预热签到活动.xlsx",
    TABLE = "Artemis",
    COMMAND = "select BinData from `Artemis` where ActivityId=? AND UnlockDay=?",
    KEY_PREFIX = "ArtemisByDay",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configArtemisByDay.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configArtemisByDay.GetConfig"),
    CONFIG_STAT_PREFIX = "configArtemisByDay.GetConfig(";
exports.configArtemisByDay = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, i, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${i})`),
            e = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (n) {
                var C = KEY_PREFIX + `#${o}#${i})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (a) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, i, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["ActivityId", o], ["UnlockDay", i])) {
                C = void 0;
                if ([e, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", o], [
                        "UnlockDay", i
                    ]), e) {
                    const a = Artemis_1.Artemis.getRootAsArtemis(new byte_buffer_1.ByteBuffer(new Uint8Array(C
                        .buffer)));
                    return n && (e = KEY_PREFIX + `#${o}#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ArtemisByDay.js.map
