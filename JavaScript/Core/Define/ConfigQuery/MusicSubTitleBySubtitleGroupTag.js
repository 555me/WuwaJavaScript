"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMusicSubTitleBySubtitleGroupTag = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MusicSubTitle_1 = require("../Config/MusicSubTitle"),
    DB = "db_musicsubtitle.db",
    FILE = "k.可视化编辑/c.Csv/y.音乐字幕/*.csv*",
    TABLE = "MusicSubTitle",
    COMMAND = "select BinData from `MusicSubTitle` where SubtitleGroupTag=?",
    KEY_PREFIX = "MusicSubTitleBySubtitleGroupTag",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMusicSubTitleBySubtitleGroupTag.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configMusicSubTitleBySubtitleGroupTag.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configMusicSubTitleBySubtitleGroupTag.GetConfigList(";
exports.configMusicSubTitleBySubtitleGroupTag = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`),
            n = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (t) {
                var e = KEY_PREFIX + `#${i})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (C) return o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (n = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, i, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["SubtitleGroupTag",
                            i])) break;
                    var g = void 0;
                    if ([n, g] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "SubtitleGroupTag", i
                        ]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    g = MusicSubTitle_1.MusicSubTitle.getRootAsMusicSubTitle(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(g.buffer)));
                    C.push(g)
                }
                return t && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, C, C.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MusicSubTitleBySubtitleGroupTag.js.map
