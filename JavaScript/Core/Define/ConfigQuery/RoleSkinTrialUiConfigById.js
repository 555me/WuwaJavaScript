"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRoleSkinTrialUiConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RoleSkinTrialUiConfig_1 = require("../Config/RoleSkinTrialUiConfig"),
    DB = "db_roleskintrial.db",
    FILE = "j.角色皮肤试用活动.xlsx",
    TABLE = "RoleSkinTrialUiConfig",
    COMMAND = "select BinData from `RoleSkinTrialUiConfig` where Id=?",
    KEY_PREFIX = "RoleSkinTrialUiConfigById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRoleSkinTrialUiConfigById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRoleSkinTrialUiConfigById.GetConfig"),
    CONFIG_STAT_PREFIX = "configRoleSkinTrialUiConfigById.GetConfig(";
exports.configRoleSkinTrialUiConfigById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (i, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (o) {
                var t = KEY_PREFIX + `#${i})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (C) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", i])) {
                t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", i]), e) {
                    const C = RoleSkinTrialUiConfig_1.RoleSkinTrialUiConfig.getRootAsRoleSkinTrialUiConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return o && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RoleSkinTrialUiConfigById.js.map
