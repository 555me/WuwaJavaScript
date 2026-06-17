"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMotorOnlineRoleSkinByRoleSkinId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MotorOnlineRoleSkin_1 = require("../Config/MotorOnlineRoleSkin"),
    DB = "db.onlinemotor.db",
    FILE = "l.联机摩托跑酷.xlsx",
    TABLE = "MotorOnlineRoleSkin",
    COMMAND = "select BinData from `MotorOnlineRoleSkin` where RoleSkinId=?",
    KEY_PREFIX = "MotorOnlineRoleSkinByRoleSkinId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMotorOnlineRoleSkinByRoleSkinId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMotorOnlineRoleSkinByRoleSkinId.GetConfig"),
    CONFIG_STAT_PREFIX = "configMotorOnlineRoleSkinByRoleSkinId.GetConfig(";
exports.configMotorOnlineRoleSkinByRoleSkinId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            e = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (n) {
                var t = KEY_PREFIX + `#${o})`;
                const l = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (l) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), l
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["RoleSkinId", o])) {
                t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleSkinId", o]),
                    e) {
                    const l = MotorOnlineRoleSkin_1.MotorOnlineRoleSkin.getRootAsMotorOnlineRoleSkin(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, l)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MotorOnlineRoleSkinByRoleSkinId.js.map
