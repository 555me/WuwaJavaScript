"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configWeeklyFrameAwardById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    WeeklyFrameAward_1 = require("../Config/WeeklyFrameAward"),
    DB = "db_weeklychallenge.db",
    FILE = "z.周常框架.xlsx",
    TABLE = "WeeklyFrameAward",
    COMMAND = "select BinData from `WeeklyFrameAward` where Id = ?",
    KEY_PREFIX = "WeeklyFrameAwardById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWeeklyFrameAwardById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configWeeklyFrameAwardById.GetConfig"),
    CONFIG_STAT_PREFIX = "configWeeklyFrameAwardById.GetConfig(";
exports.configWeeklyFrameAwardById = {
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
                const a = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (a) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", e])) {
                t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", e]), i) {
                    const a = WeeklyFrameAward_1.WeeklyFrameAward.getRootAsWeeklyFrameAward(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(t.buffer)));
                    return o && (i = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WeeklyFrameAwardById.js.map
