"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMusicBeatTypeByBeatType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MusicBeatType_1 = require("../Config/MusicBeatType"),
    DB = "db_musicbeattype.db",
    FILE = "k.可视化编辑/c.Csv/y.音乐节拍配置/*.csv*",
    TABLE = "MusicBeatType",
    COMMAND = "select BinData from `MusicBeatType` where BeatType=?",
    KEY_PREFIX = "MusicBeatTypeByBeatType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMusicBeatTypeByBeatType.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMusicBeatTypeByBeatType.GetConfig"),
    CONFIG_STAT_PREFIX = "configMusicBeatTypeByBeatType.GetConfig(";
exports.configMusicBeatTypeByBeatType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (o) {
                var n = KEY_PREFIX + `#${e})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (a) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (i = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["BeatType", e])) {
                n = void 0;
                if ([i, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["BeatType", e]),
                    i) {
                    const a = MusicBeatType_1.MusicBeatType.getRootAsMusicBeatType(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(n.buffer)));
                    return o && (i = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MusicBeatTypeByBeatType.js.map
