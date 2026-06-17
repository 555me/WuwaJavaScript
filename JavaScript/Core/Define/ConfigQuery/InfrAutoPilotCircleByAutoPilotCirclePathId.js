"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configInfrAutoPilotCircleByAutoPilotCirclePathId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    InfrAutoPilotCircle_1 = require("../Config/InfrAutoPilotCircle"),
    DB = "db_infrastructure.db",
    FILE = "j.基建.xlsx",
    TABLE = "InfrAutoPilotCircle",
    COMMAND = "select BinData from `InfrAutoPilotCircle` where AutoPilotCirclePathId=?",
    KEY_PREFIX = "InfrAutoPilotCircleByAutoPilotCirclePathId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configInfrAutoPilotCircleByAutoPilotCirclePathId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configInfrAutoPilotCircleByAutoPilotCirclePathId.GetConfig"),
    CONFIG_STAT_PREFIX = "configInfrAutoPilotCircleByAutoPilotCirclePathId.GetConfig(";
exports.configInfrAutoPilotCircleByAutoPilotCirclePathId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (t) {
                var e = KEY_PREFIX + `#${o})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (C) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["AutoPilotCirclePathId", o])) {
                e = void 0;
                if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                        "AutoPilotCirclePathId", o
                    ]), n) {
                    const C = InfrAutoPilotCircle_1.InfrAutoPilotCircle.getRootAsInfrAutoPilotCircle(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return t && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=InfrAutoPilotCircleByAutoPilotCirclePathId.js.map
