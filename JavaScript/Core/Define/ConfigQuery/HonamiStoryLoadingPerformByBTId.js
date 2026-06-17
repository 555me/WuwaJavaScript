"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configHonamiStoryLoadingPerformByBTId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    HonamiStoryLoadingPerform_1 = require("../Config/HonamiStoryLoadingPerform"),
    DB = "db_honamistory.db",
    FILE = "s.穗波奇妙物语局外.xlsx",
    TABLE = "HonamiStoryLoadingPerform",
    COMMAND = "select BinData from `HonamiStoryLoadingPerform` where MainBTId=?",
    KEY_PREFIX = "HonamiStoryLoadingPerformByBTId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configHonamiStoryLoadingPerformByBTId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configHonamiStoryLoadingPerformByBTId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configHonamiStoryLoadingPerformByBTId.GetConfigList(";
exports.configHonamiStoryLoadingPerformByBTId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (n) {
                var r = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (e) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const e = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["MainBTId", o]))
                break;
                    var a = void 0;
                    if ([t, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["MainBTId", o]),
                        !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = HonamiStoryLoadingPerform_1.HonamiStoryLoadingPerform
                        .getRootAsHonamiStoryLoadingPerform(new byte_buffer_1.ByteBuffer(new Uint8Array(a
                            .buffer)));
                    e.push(a)
                }
                return n && (r = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, e, e.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=HonamiStoryLoadingPerformByBTId.js.map
