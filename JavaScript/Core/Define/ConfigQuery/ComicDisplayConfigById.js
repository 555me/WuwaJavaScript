"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configComicDisplayConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ComicDisplayConfig_1 = require("../Config/ComicDisplayConfig"),
    DB = "db_comic.db",
    FILE = "m.漫画.xlsx",
    TABLE = "ComicDisplayConfig",
    COMMAND = "select BinData from `ComicDisplayConfig` where Id=?",
    KEY_PREFIX = "ComicDisplayConfigById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configComicDisplayConfigById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configComicDisplayConfigById.GetConfig"),
    CONFIG_STAT_PREFIX = "configComicDisplayConfigById.GetConfig(";
exports.configComicDisplayConfigById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            C = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (C) {
            if (i) {
                var t = KEY_PREFIX + `#${o})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (f) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (C = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                t = void 0;
                if ([C, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), C) {
                    const f = ComicDisplayConfig_1.ComicDisplayConfig.getRootAsComicDisplayConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return i && (C = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(C, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ComicDisplayConfigById.js.map
