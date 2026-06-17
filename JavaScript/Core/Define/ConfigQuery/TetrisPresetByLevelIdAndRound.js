"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTetrisPresetByLevelIdAndRound = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TetrisPreset_1 = require("../Config/TetrisPreset"),
    DB = "db_tetris.db",
    FILE = "e.俄罗斯方块.xlsx",
    TABLE = "TetrisPreset",
    COMMAND = "select BinData from `TetrisPreset` where LevelId=? And Round=?",
    KEY_PREFIX = "TetrisPresetByLevelIdAndRound",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTetrisPresetByLevelIdAndRound.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configTetrisPresetByLevelIdAndRound.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configTetrisPresetByLevelIdAndRound.GetConfigList(";
exports.configTetrisPresetByLevelIdAndRound = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (e, o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${e}#${o})`),
            i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (n) {
                var r = KEY_PREFIX + `#${e}#${o})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (f) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, o, ...logPair)) {
                const f = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["LevelId", e], [
                            "Round", o
                        ])) break;
                    var C = void 0;
                    if ([i, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["LevelId", e], [
                            "Round", o
                        ]), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    C = TetrisPreset_1.TetrisPreset.getRootAsTetrisPreset(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(C.buffer)));
                    f.push(C)
                }
                return n && (r = KEY_PREFIX + `#${e}#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, f, f
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TetrisPresetByLevelIdAndRound.js.map
