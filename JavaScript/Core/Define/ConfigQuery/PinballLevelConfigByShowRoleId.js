"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPinballLevelConfigByShowRoleId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PinballLevelConfig_1 = require("../Config/PinballLevelConfig"),
    DB = "db_pinballbattle.db",
    FILE = "x.星弹奇游_关卡.xlsx",
    TABLE = "PinballLevelConfig",
    COMMAND = "select BinData from `PinballLevelConfig` where ShowRoleId=?",
    KEY_PREFIX = "PinballLevelConfigByShowRoleId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPinballLevelConfigByShowRoleId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPinballLevelConfigByShowRoleId.GetConfig"),
    CONFIG_STAT_PREFIX = "configPinballLevelConfigByShowRoleId.GetConfig(";
exports.configPinballLevelConfigByShowRoleId = {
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
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ShowRoleId", o])) {
                t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ShowRoleId", o]),
                    e) {
                    const l = PinballLevelConfig_1.PinballLevelConfig.getRootAsPinballLevelConfig(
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
//# sourceMappingURL=PinballLevelConfigByShowRoleId.js.map
