"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFloroRanchWeeklyChoiceAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FloroRanchWeeklyChoice_1 = require("../Config/FloroRanchWeeklyChoice"),
    DB = "db_flororanchevent.db",
    FILE = "f.弗洛洛牧场_事件.xlsx",
    TABLE = "FloroRanchWeeklyChoice",
    COMMAND = "select BinData from `FloroRanchWeeklyChoice`",
    KEY_PREFIX = "FloroRanchWeeklyChoiceAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFloroRanchWeeklyChoiceAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configFloroRanchWeeklyChoiceAll.GetConfigList");
exports.configFloroRanchWeeklyChoiceAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var n;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), n =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var e = KEY_PREFIX + ")";
                const t = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (t) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), t
            }
            const t = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var i = void 0;
                if ([n, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !n)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                i = FloroRanchWeeklyChoice_1.FloroRanchWeeklyChoice.getRootAsFloroRanchWeeklyChoice(
                    new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                t.push(i)
            }
            return o && (e = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(e, t, t.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FloroRanchWeeklyChoiceAll.js.map
