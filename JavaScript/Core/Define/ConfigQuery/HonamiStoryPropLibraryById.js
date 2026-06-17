"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configHonamiStoryPropLibraryById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    HonamiStoryPropLibrary_1 = require("../Config/HonamiStoryPropLibrary"),
    DB = "db_honamistory.db",
    FILE = "s.穗波奇妙物语道具.xlsx",
    TABLE = "HonamiStoryPropLibrary",
    COMMAND = "select BinData from `HonamiStoryPropLibrary` where Id=?",
    KEY_PREFIX = "HonamiStoryPropLibraryById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configHonamiStoryPropLibraryById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configHonamiStoryPropLibraryById.GetConfig"),
    CONFIG_STAT_PREFIX = "configHonamiStoryPropLibraryById.GetConfig(";
exports.configHonamiStoryPropLibraryById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            r = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (r) {
            if (n) {
                var t = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (a) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (r = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                t = void 0;
                if ([r, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), r) {
                    const a = HonamiStoryPropLibrary_1.HonamiStoryPropLibrary.getRootAsHonamiStoryPropLibrary(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return n && (r = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=HonamiStoryPropLibraryById.js.map
