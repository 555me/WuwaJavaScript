"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSurvivorsTaskByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SurvivorsTask_1 = require("../Config/SurvivorsTask"),
    DB = "db_survivors.db",
    FILE = "x.幸存者_活动.xlsx",
    TABLE = "SurvivorsTask",
    COMMAND = "select BinData from `SurvivorsTask` where ActivityId=?",
    KEY_PREFIX = "SurvivorsTaskByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSurvivorsTaskByActivityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSurvivorsTaskByActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configSurvivorsTaskByActivityId.GetConfigList(";
exports.configSurvivorsTaskByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (o) {
                var r = KEY_PREFIX + `#${i})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (a) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", i]))
                        break;
                    var e = void 0;
                    if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            i]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    e = SurvivorsTask_1.SurvivorsTask.getRootAsSurvivorsTask(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(e.buffer)));
                    a.push(e)
                }
                return o && (r = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, a, a.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SurvivorsTaskByActivityId.js.map
