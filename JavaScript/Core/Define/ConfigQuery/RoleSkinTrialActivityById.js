"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRoleSkinTrialActivityById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RoleSkinTrialActivity_1 = require("../Config/RoleSkinTrialActivity"),
    DB = "db_roleskintrial.db",
    FILE = "j.角色皮肤试用活动.xlsx",
    TABLE = "RoleSkinTrialActivity",
    COMMAND = "select BinData from `RoleSkinTrialActivity` where Id=?",
    KEY_PREFIX = "RoleSkinTrialActivityById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRoleSkinTrialActivityById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRoleSkinTrialActivityById.GetConfig"),
    CONFIG_STAT_PREFIX = "configRoleSkinTrialActivityById.GetConfig(";
exports.configRoleSkinTrialActivityById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (i, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (o) {
                var e = KEY_PREFIX + `#${i})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (a) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", i])) {
                e = void 0;
                if ([t, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", i]), t) {
                    const a = RoleSkinTrialActivity_1.RoleSkinTrialActivity.getRootAsRoleSkinTrialActivity(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return o && (t = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RoleSkinTrialActivityById.js.map
