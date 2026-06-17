"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRhythmSubLevelByLevelId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RhythmSubLevel_1 = require("../Config/RhythmSubLevel"),
    DB = "db_rhythmship.db",
    FILE = "j.节奏飞船_局外.xlsx",
    TABLE = "RhythmSubLevel",
    COMMAND = "select BinData from `RhythmSubLevel` where LevelId=?",
    KEY_PREFIX = "RhythmSubLevelByLevelId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRhythmSubLevelByLevelId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRhythmSubLevelByLevelId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configRhythmSubLevelByLevelId.GetConfigList(";
exports.configRhythmSubLevelByLevelId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (e) {
                var i = KEY_PREFIX + `#${o})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (m) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const m = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["LevelId", o])) break;
                    var C = void 0;
                    if ([n, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["LevelId", o]),
                        !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    C = RhythmSubLevel_1.RhythmSubLevel.getRootAsRhythmSubLevel(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(C.buffer)));
                    m.push(C)
                }
                return e && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, m, m.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RhythmSubLevelByLevelId.js.map
