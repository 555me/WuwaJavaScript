"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configGuessJokerLevelById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    GuessJokerLevel_1 = require("../Config/GuessJokerLevel"),
    DB = "db_guessjokercard.db",
    FILE = "c.猜鬼牌玩法.xlsx",
    TABLE = "GuessJokerLevel",
    COMMAND = "select BinData from `GuessJokerLevel` where Id=?",
    KEY_PREFIX = "GuessJokerLevelById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configGuessJokerLevelById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configGuessJokerLevelById.GetConfig"),
    CONFIG_STAT_PREFIX = "configGuessJokerLevelById.GetConfig(";
exports.configGuessJokerLevelById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (o) {
                var t = KEY_PREFIX + `#${e})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (C) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", e])) {
                t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", e]), i) {
                    const C = GuessJokerLevel_1.GuessJokerLevel.getRootAsGuessJokerLevel(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(t.buffer)));
                    return o && (i = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=GuessJokerLevelById.js.map
