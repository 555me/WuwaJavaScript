"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configHonamiStoryOutDialogByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    HonamiStoryOutDialog_1 = require("../Config/HonamiStoryOutDialog"),
    DB = "db_honamistory.db",
    FILE = "s.穗波奇妙物语局外.xlsx",
    TABLE = "HonamiStoryOutDialog",
    COMMAND = "select BinData from `HonamiStoryOutDialog` where ActivityId=?",
    KEY_PREFIX = "HonamiStoryOutDialogByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configHonamiStoryOutDialogByActivityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configHonamiStoryOutDialogByActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configHonamiStoryOutDialogByActivityId.GetConfigList(";
exports.configHonamiStoryOutDialogByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (i) {
                var a = KEY_PREFIX + `#${o})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (g) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const g = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", o]))
                        break;
                    var e = void 0;
                    if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            o]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    e = HonamiStoryOutDialog_1.HonamiStoryOutDialog.getRootAsHonamiStoryOutDialog(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    g.push(e)
                }
                return i && (a = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, g, g.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=HonamiStoryOutDialogByActivityId.js.map
