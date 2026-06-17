"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configBabelTowerDailyTaskByTaskId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    BabelTowerDailyTask_1 = require("../Config/BabelTowerDailyTask"),
    DB = "db_babeltower.db",
    FILE = "b.巴别塔活动.xlsx",
    TABLE = "BabelTowerDailyTask",
    COMMAND = "select BinData from `BabelTowerDailyTask` where TaskId=?",
    KEY_PREFIX = "BabelTowerDailyTaskByTaskId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configBabelTowerDailyTaskByTaskId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configBabelTowerDailyTaskByTaskId.GetConfig"),
    CONFIG_STAT_PREFIX = "configBabelTowerDailyTaskByTaskId.GetConfig(";
exports.configBabelTowerDailyTaskByTaskId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, a = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            n = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (a) {
                var i = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (t) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["TaskId", o])) {
                i = void 0;
                if ([n, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TaskId", o]), n) {
                    const t = BabelTowerDailyTask_1.BabelTowerDailyTask.getRootAsBabelTowerDailyTask(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return a && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=BabelTowerDailyTaskByTaskId.js.map
