"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configHonamiStoryLoadingPerformByBTIdAndTiming = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    HonamiStoryLoadingPerform_1 = require("../Config/HonamiStoryLoadingPerform"),
    DB = "db_honamistory.db",
    FILE = "s.穗波奇妙物语局外.xlsx",
    TABLE = "HonamiStoryLoadingPerform",
    COMMAND = "select BinData from `HonamiStoryLoadingPerform` where MainBTId=? AND Timing = ?",
    KEY_PREFIX = "HonamiStoryLoadingPerformByBTIdAndTiming",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configHonamiStoryLoadingPerformByBTIdAndTiming.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configHonamiStoryLoadingPerformByBTIdAndTiming.GetConfig"),
    CONFIG_STAT_PREFIX = "configHonamiStoryLoadingPerformByBTIdAndTiming.GetConfig(";
exports.configHonamiStoryLoadingPerformByBTIdAndTiming = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${n})`),
            m = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (m) {
            if (i) {
                var r = KEY_PREFIX + `#${o}#${n})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (a) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (m = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["MainBTId", o], ["Timing", n])) {
                r = void 0;
                if ([m, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["MainBTId", o], [
                        "Timing", n
                    ]), m) {
                    const a = HonamiStoryLoadingPerform_1.HonamiStoryLoadingPerform
                        .getRootAsHonamiStoryLoadingPerform(new byte_buffer_1.ByteBuffer(new Uint8Array(r
                            .buffer)));
                    return i && (m = KEY_PREFIX + `#${o}#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(m, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=HonamiStoryLoadingPerformByBTIdAndTiming.js.map
