"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configInfrActivityTaskByTaskId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    InfrActivityTask_1 = require("../Config/InfrActivityTask"),
    DB = "db_infrastructure.db",
    FILE = "j.基建.xlsx",
    TABLE = "InfrActivityTask",
    COMMAND = "select BinData from `InfrActivityTask` where TaskId=?",
    KEY_PREFIX = "InfrActivityTaskByTaskId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configInfrActivityTaskByTaskId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configInfrActivityTaskByTaskId.GetConfig"),
    CONFIG_STAT_PREFIX = "configInfrActivityTaskByTaskId.GetConfig(";
exports.configInfrActivityTaskByTaskId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            o = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o) {
            if (t) {
                var a = KEY_PREFIX + `#${n})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (f) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["TaskId", n])) {
                a = void 0;
                if ([o, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TaskId", n]), o) {
                    const f = InfrActivityTask_1.InfrActivityTask.getRootAsInfrActivityTask(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(a.buffer)));
                    return t && (o = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(o, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=InfrActivityTaskByTaskId.js.map
