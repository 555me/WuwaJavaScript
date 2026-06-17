"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMotorAttrById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MotorAttr_1 = require("../Config/MotorAttr"),
    DB = "db_motor.db",
    FILE = "m.摩托车.xlsx",
    TABLE = "MotorAttr",
    COMMAND = "select BinData from `MotorAttr` where Id=?",
    KEY_PREFIX = "MotorAttrById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMotorAttrById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMotorAttrById.GetConfig"),
    CONFIG_STAT_PREFIX = "configMotorAttrById.GetConfig(";
exports.configMotorAttrById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (t) {
                var r = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (e) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                r = void 0;
                if ([i, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), i) {
                    const e = MotorAttr_1.MotorAttr.getRootAsMotorAttr(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(r.buffer)));
                    return t && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MotorAttrById.js.map
