"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTetrisByActivityIdAndGroupId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    Tetris_1 = require("../Config/Tetris"),
    DB = "db_tetris.db",
    FILE = "e.俄罗斯方块.xlsx",
    TABLE = "Tetris",
    COMMAND = "select BinData from `Tetris` where ActivityId=? And GroupId=?",
    KEY_PREFIX = "TetrisByActivityIdAndGroupId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTetrisByActivityIdAndGroupId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configTetrisByActivityIdAndGroupId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configTetrisByActivityIdAndGroupId.GetConfigList(";
exports.configTetrisByActivityIdAndGroupId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i, o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i}#${o})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (t) {
                var r = KEY_PREFIX + `#${i}#${o})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (f) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, o, ...logPair)) {
                const f = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", i], [
                            "GroupId", o
                        ])) break;
                    var C = void 0;
                    if ([e, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            i], ["GroupId", o]), !e) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...
                            logPair), n?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon
                        .AllConfigStatementStat.Stop();
                    C = Tetris_1.Tetris.getRootAsTetris(new byte_buffer_1.ByteBuffer(new Uint8Array(C.buffer)));
                    f.push(C)
                }
                return t && (r = KEY_PREFIX + `#${i}#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, f, f
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TetrisByActivityIdAndGroupId.js.map
