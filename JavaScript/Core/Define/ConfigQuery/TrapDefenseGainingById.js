"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTrapDefenseGainingById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TrapDefenseGaining_1 = require("../Config/TrapDefenseGaining"),
    DB = "db_trapdefense.db",
    FILE = "x.陷阱塔防活动_增益.xlsx",
    TABLE = "TrapDefenseGaining",
    COMMAND = "select BinData from `TrapDefenseGaining` where Id=?",
    KEY_PREFIX = "TrapDefenseGainingById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTrapDefenseGainingById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configTrapDefenseGainingById.GetConfig"),
    CONFIG_STAT_PREFIX = "configTrapDefenseGainingById.GetConfig(";
exports.configTrapDefenseGainingById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            i = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (e) {
                var t = KEY_PREFIX + `#${n})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (a) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), i) {
                    const a = TrapDefenseGaining_1.TrapDefenseGaining.getRootAsTrapDefenseGaining(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return e && (i = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TrapDefenseGainingById.js.map
