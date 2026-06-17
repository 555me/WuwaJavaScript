"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configHonamiStoryOutDialogByActivityIdAndType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    HonamiStoryOutDialog_1 = require("../Config/HonamiStoryOutDialog"),
    DB = "db_honamistory.db",
    FILE = "s.穗波奇妙物语局外.xlsx",
    TABLE = "HonamiStoryOutDialog",
    COMMAND = "select BinData from `HonamiStoryOutDialog` where ActivityId=? AND Type = ?",
    KEY_PREFIX = "HonamiStoryOutDialogByActivityIdAndType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configHonamiStoryOutDialogByActivityIdAndType.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configHonamiStoryOutDialogByActivityIdAndType.GetConfig"),
    CONFIG_STAT_PREFIX = "configHonamiStoryOutDialogByActivityIdAndType.GetConfig(";
exports.configHonamiStoryOutDialogByActivityIdAndType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, i, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${i})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (t) {
                var a = KEY_PREFIX + `#${o}#${i})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (g) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, i, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["ActivityId", o], ["Type", i])) {
                a = void 0;
                if ([e, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", o], [
                        "Type", i
                    ]), e) {
                    const g = HonamiStoryOutDialog_1.HonamiStoryOutDialog.getRootAsHonamiStoryOutDialog(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    return t && (e = KEY_PREFIX + `#${o}#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, g)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=HonamiStoryOutDialogByActivityIdAndType.js.map
